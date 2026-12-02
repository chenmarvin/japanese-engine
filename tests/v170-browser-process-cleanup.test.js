'use strict';
const assert=require('node:assert/strict'),{EventEmitter}=require('node:events');
const fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const observe=require('./helpers/v170-browser-process-cleanup.js');
class Browser extends EventEmitter{
 constructor(onKill){super();this.exitCode=null;this.signalCode=null;this.signals=[];this.onKill=onKill;}
 kill(signal){this.signals.push(signal);this.onKill?.(signal,this);return true;}
}
(async()=>{
 const directory=fs.mkdtempSync(path.join(os.tmpdir(),'v170-close-order-'));
 try{
  let closed=false;
  const child=new Browser((signal,p)=>setImmediate(()=>{
   p.signalCode=signal;p.emit('exit',null,signal);
   // Simulate a final profile write after exit but before stdio close.
   setImmediate(()=>{fs.writeFileSync(path.join(directory,'last-write'),'closed');closed=true;p.emit('close',null,signal);});
  }));
  const stop=observe(child);await stop();
  assert.equal(closed,true,'Shutdown must await close, not merely exit');
  assert.equal(fs.readFileSync(path.join(directory,'last-write'),'utf8'),'closed');
  assert.equal(child.exitCode,null,'A signalled exit legitimately leaves exitCode null');
  assert.deepEqual(child.signals,['SIGTERM'],'Signalled close must not cause a redundant SIGKILL');
  await stop();assert.deepEqual(child.signals,['SIGTERM'],'An observed close is idempotent');

  const alreadySignalled=new Browser(()=>assert.fail('Do not kill an exited process'));
  const stopSignalled=observe(alreadySignalled);alreadySignalled.signalCode='SIGTERM';alreadySignalled.emit('exit',null,'SIGTERM');
  setImmediate(()=>alreadySignalled.emit('close',null,'SIGTERM'));await stopSignalled();assert.deepEqual(alreadySignalled.signals,[]);

  const stubborn=new Browser((signal,p)=>{if(signal==='SIGKILL'){p.signalCode=signal;queueMicrotask(()=>p.emit('close',null,signal));}});
  await observe(stubborn,{timeoutMs:5})();assert.deepEqual(stubborn.signals,['SIGTERM','SIGKILL']);
  const stuck=new Browser();await assert.rejects(observe(stuck,{timeoutMs:5})(),/did not close/);
  assert.deepEqual(stuck.signals,['SIGTERM','SIGKILL'],'Failed cleanup remains a failure, never a skip');

  const exited=new Browser(()=>assert.fail('An already closed process must not be killed'));
  const stopExited=observe(exited);exited.exitCode=0;exited.emit('close',0,null);await stopExited();
  assert.throws(()=>observe(exited,{timeoutMs:0}),/Positive browser shutdown timeout/);
 }finally{fs.rmSync(directory,{recursive:true,force:true,maxRetries:5,retryDelay:100});}
 console.log('PASS: browser shutdown waits for close after signalled exit and final profile writes, escalates only when still running, and preserves bounded failure');
})().catch(error=>{console.error(error);process.exitCode=1;});
