'use strict';
// Observe close at spawn time: signal termination leaves exitCode null, and
// exit precedes stdio closure. Do not delete a profile on exit alone.
function observeBrowserShutdown(child,{timeoutMs=3000}={}){
 if(!Number.isInteger(timeoutMs)||timeoutMs<1)throw new RangeError('Positive browser shutdown timeout required');
 let closed=false,resolveClosed;
 const completion=new Promise(resolve=>{resolveClosed=resolve;});
 child.once('close',()=>{closed=true;resolveClosed();});
 const running=()=>child.exitCode===null&&child.signalCode===null;
 const wait=()=>closed?Promise.resolve(true):new Promise(resolve=>{
  const timer=setTimeout(()=>resolve(false),timeoutMs);
  completion.then(()=>{clearTimeout(timer);resolve(true);});
 });
 return async function shutdown(){
  if(closed)return;
  if(running())child.kill('SIGTERM');
  if(await wait())return;
  if(running())child.kill('SIGKILL');
  if(!await wait())throw new Error('Browser process/stdio did not close after bounded shutdown');
 };
}
module.exports=observeBrowserShutdown;
