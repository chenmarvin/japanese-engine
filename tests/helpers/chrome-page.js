'use strict';
// Opens web/index.html in real headless Chrome (required: a missing Chrome is a failure, never a skip) with a fresh profile.
const fs=require('fs'),os=require('os'),path=require('path'),{spawn,spawnSync}=require('child_process'),{pathToFileURL}=require('url');
const observeBrowserShutdown=require('./v170-browser-process-cleanup.js');
const delay=ms=>new Promise(r=>setTimeout(r,ms));
module.exports=async function(body,{width=1000,height=760,mobile=false}={}){
 const bin=(process.env.CHROME_BIN?[process.env.CHROME_BIN]:['google-chrome','chromium','chromium-browser']).find(b=>spawnSync(b,['--version']).status===0);
 if(!bin)throw new Error('Chrome/Chromium is required; set CHROME_BIN');
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'v350-chrome-'));let socket=null,errors=[];
 const child=spawn(bin,['--headless=new','--no-sandbox','--disable-gpu','--disable-dev-shm-usage','--no-first-run','--hide-scrollbars','--remote-debugging-port=0','--user-data-dir='+dir,'about:blank'],{stdio:['ignore','ignore','pipe']});
 // Chrome's helper processes share this pipe, so the child's "close" event comes only after all of them have ended; until then
 // they may still write to the profile.
 child.stderr.resume();const shutdown=observeBrowserShutdown(child,{timeoutMs:10000});let result,failure=null;
 try{
  const portFile=path.join(dir,'DevToolsActivePort');let port=null;
  for(let i=0;i<300&&!port;i++){try{port=Number(fs.readFileSync(portFile,'utf8').split('\n')[0])}catch(_){}if(!port)await delay(50);}
  if(!port)throw new Error('Chrome did not start');
  const page=(await (await fetch('http://127.0.0.1:'+port+'/json/list')).json()).find(t=>t.type==='page');
  socket=new WebSocket(page.webSocketDebuggerUrl);await new Promise((ok,no)=>{socket.onopen=ok;socket.onerror=no;});
  let id=0;const waiting=new Map();
  socket.onmessage=e=>{const m=JSON.parse(e.data);if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text);
   const w=waiting.get(m.id);if(w){waiting.delete(m.id);clearTimeout(w.timer);m.error?w.no(new Error(m.error.message)):w.ok(m.result);}};
  const send=(method,params={})=>new Promise((ok,no)=>{const k=++id,timer=setTimeout(()=>no(new Error('Chrome timeout: '+method)),30000);waiting.set(k,{ok,no,timer});socket.send(JSON.stringify({id:k,method,params}));});
  const run=async expression=>{const r=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw new Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);return r.result.value;};
  await send('Runtime.enable');await send('Page.enable');await send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile});
  const open=async()=>{await send('Page.navigate',{url:pathToFileURL(path.join(__dirname,'..','..','web','index.html')).href});
   for(let i=0;i<300;i++){if(await run("location.protocol==='file:'&&document.readyState==='complete'"))return;await delay(50);}throw new Error('The page did not load');};
  await open();
  const shot=async file=>fs.writeFileSync(file,Buffer.from((await send('Page.captureScreenshot',{format:'png'})).data,'base64'));
  result=await body({run,open,shot});if(errors.length)throw new Error('Page errors:\n'+errors.join('\n'));
 }catch(e){failure=e;}
 // A cleanup problem never hides a failed check.
 try{if(socket)socket.close();await shutdown();fs.rmSync(dir,{recursive:true,force:true,maxRetries:5,retryDelay:100});}catch(e){if(!failure)failure=e;else console.error('Chrome cleanup also failed:',e);}
 if(failure)throw failure;return result;
};
