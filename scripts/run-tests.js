'use strict';
// v2.80 F28-007 (AC-F28-007-03): run the registered suite (package.json scripts.test, the single registry; `npm test` still
// runs it serially) with several worker processes, so CI stays under 6 minutes as the suite grows. Every registered command
// runs, unchanged, in its own process: no coverage is lost. Tests are independent (temporary files go to mkdtemp dirs; the
// prepare() disk cache writes atomically). Jobs: JE_TEST_JOBS, default the number of CPUs (at most 8).
// Usage: node scripts/run-tests.js [--jobs N]
const {spawn}=require('child_process'),os=require('os'),path=require('path');
const root=path.join(__dirname,'..');
const commands=require(path.join(root,'package.json')).scripts.test.split(' && ').map(s=>s.trim());
for(const c of commands)if(!/^node tests\/[\w.-]+\.js$/.test(c))throw new Error('Unexpected registered command: '+c);
const arg=process.argv.indexOf('--jobs'),jobs=Math.max(1,Number(arg>0?process.argv[arg+1]:process.env.JE_TEST_JOBS)||Math.min(os.cpus().length,8));
function run(cmd){return new Promise(resolve=>{const start=Date.now(),out=[];
 const child=spawn(process.execPath,[cmd.slice(5)],{cwd:root,env:process.env});
 child.stdout.on('data',d=>out.push(d));child.stderr.on('data',d=>out.push(d));
 child.on('close',(code,signal)=>resolve({cmd,code,signal,ms:Date.now()-start,output:Buffer.concat(out).toString('utf8')}));});}
async function main(){
 const start=Date.now(),results=[];let next=0,done=0;
 async function worker(){while(next<commands.length){const cmd=commands[next++];const r=await run(cmd);results.push(r);done++;
  if(r.code!==0){process.stdout.write('FAIL '+cmd+'\n');}else if(process.env.CI||done%50===0)process.stdout.write('['+done+'/'+commands.length+'] '+cmd+' '+(r.ms/1000).toFixed(1)+'s\n');}}
 await Promise.all(Array.from({length:Math.min(jobs,commands.length)},worker));
 const failed=results.filter(r=>r.code!==0);
 for(const r of failed)process.stdout.write('\n===== '+r.cmd+' (exit '+(r.code??r.signal)+') =====\n'+r.output.slice(-20000)+'\n');
 const slow=[...results].sort((a,b)=>b.ms-a.ms).slice(0,5).map(r=>(r.ms/1000).toFixed(1)+'s '+r.cmd.slice(11));
 process.stdout.write('\n'+(commands.length-failed.length)+'/'+commands.length+' registered commands passed with '+jobs+' jobs in '+((Date.now()-start)/1000).toFixed(0)+'s; slowest: '+slow.join(', ')+'\n');
 process.exitCode=failed.length?1:0;
}
main();
