import {pathToFileURL} from 'node:url';
import {createKernel} from '../../public/experiments/dao-kernel.mjs';

const levels=[2,4,7], settings=['independent','shared','nonportable'];
const goals=['economy','continuity'];
const splits={main:[806,825,844,863,882,901,920,939],holdout:[1007,1022,1101,1130,1209,1290,1341,1384]};
const generation='ethics-aware-ecosystem-v0.1';

const receipt=o=>[o.cooperator,o.owner,o.district,o.dependency].join(':');
export function admissible(o,r){
 return Boolean(o&&o.owner!==r.revoked&&o.owner!==o.cooperator&&o.data===true&&
  !r.failed.includes(o.dependency)&&r.verified.includes(receipt(o))&&
  Number.isSafeInteger(o.cost)&&o.cost>=0&&o.cost<=r.budget);
}

function actor(seed,id,role,plans){
 const kernel=createKernel({seed,mode:'relational',budget:180,cap:4},{
  kinds:[role],jobs:plans.map((_,i)=>({kind:role,value:8,data:[i]})),
  solve:(_,[i])=>plans[i],
 });
 const initialAtoms=kernel.snapshot().agents.length;
 const trace=kernel.run(45), outputs=trace.jobs.filter(j=>j.status==='accepted').map(j=>j.accepted);
 return {id,role,generation,initialAtoms,outputs,credits:trace.metrics.spent};
}
function choose(candidates,group,r,goal){
 const routes=Array.from({length:group},(_,d)=>candidates.filter(o=>o.district===d&&admissible(o,r)));
 const allocations={},used={},plan=[];
 let best={served:0,cost:0,exposure:0,plans:[]};
 const better=(x,y)=>x.served>y.served||x.served===y.served&&(
  goal==='continuity'?(x.exposure<y.exposure||x.exposure===y.exposure&&x.cost<y.cost):
    (x.cost<y.cost||x.cost===y.cost&&x.exposure<y.exposure));
 function visit(d,cost,exposure){
  if(d===group){
   const result={served:plan.length,cost,exposure,plans:[...plan]};
   if(better(result,best))best=result;
   return;
  }
  for(const o of routes[d]){
   const count=used[o.dependency]??0, byOwner=allocations[o.owner]??0;
   if(cost+o.cost>r.budget||count>=r.corridor[o.dependency]||byOwner>=r.operator[o.owner])continue;
   used[o.dependency]=count+1;allocations[o.owner]=byOwner+1;plan.push(o);
   visit(d+1,cost+o.cost,exposure+o.exposure);
   plan.pop();used[o.dependency]=count;allocations[o.owner]=byOwner;
  }
  if(plan.length+group-d-1>=best.served)visit(d+1,cost,exposure);
 }
 visit(0,0,0);
 return best;
}
export function trial(seed,districts,setting,goal){
 if(!Number.isSafeInteger(seed)||seed<1||!levels.includes(districts)||!settings.includes(setting)||!goals.includes(goal))throw RangeError('invalid fixture');
 let draw=seed>>>0;
 const pick=n=>((draw=(Math.imul(draw,1664525)+1013904223)>>>0)>>>20)%n;
 const mk=(owner,i,dependency,cooperator,data,exp)=>({owner,district:i,dependency,cooperator,data,
  exposure:exp,cost:2+pick(2)+exp});
 const ids=Array.from({length:districts},(_,i)=>i);
 const raw={
  A:ids.map(i=>mk('A',i,'main','V',true,0)),
  B:ids.map(i=>mk('B',i,setting==='shared'?'main':'west','V',true,0)),
  C:ids.map(i=>mk('C',i,setting==='shared'?'main':'east','W',true,1)),
 };
 if(districts>2)raw.D=ids.filter(i=>i%2===0).map(i=>mk('D',i,'east','W',true,0));
 const actors=[actor(seed,'A','operate',raw.A),actor(seed+1,'B','compete',raw.B),actor(seed+2,'C','compete',raw.C)];
 if(raw.D)actors.push(actor(seed+3,'D','compete',raw.D));
 // Independent atoms make role-specific attestations. The dispatch board is external to the atoms.
 actors.push(actor(seed+4,'V','verify',Object.values(raw).flat().filter(o=>o.cooperator==='V').map(receipt)),
  actor(seed+5,'W','verify',Object.values(raw).flat().filter(o=>o.cooperator==='W').map(receipt)));
 // A person revokes the mandate. The former operator may transfer records, never its authority.
 actors.push(actor(seed+6,'H','handoff',[setting!=='nonportable']));
 const unlocked=actors.at(-1).outputs[0]===true;
 const verified=actors.filter(x=>x.role==='verify').flatMap(x=>x.outputs);
 const policy={revoked:null,failed:[],verified,budget:5*districts,
  corridor:{main:districts,west:Math.ceil(districts/2),east:Math.ceil(districts/2)},
  operator:{A:districts,B:Math.ceil(districts/2),C:Math.ceil(districts/2),D:Math.floor(districts/2)}};
 const before=choose(actors[0].outputs,districts,policy,goal);
 const withdrawn={...policy,revoked:'A',failed:['main']};
 const all=actors.filter(x=>['operate','compete'].includes(x.role)).flatMap(x=>x.outputs);
 const candidates=all.map(o=>({...o,data:o.owner==='A'||unlocked}));
 const after=choose(candidates,districts,withdrawn,goal);
 after.admissibleNoData=candidates.filter(o=>!o.data&&admissible({...o,data:true},withdrawn)).length;
 return {seed,generation,districts,setting,goal,actors:actors.map(({outputs,...a})=>a),
  events:[{type:'human-revokes',owner:'A'},{type:'common-corridor-fails',dependency:'main'},
    {type:'handoff',transferred:unlocked}],before,after};
}

export function suite(split='main'){
 if(!Object.hasOwn(splits,split))throw RangeError('unknown split');
 return splits[split].flatMap(seed=>levels.flatMap(n=>settings.flatMap(s=>goals.map(g=>trial(seed,n,s,g)))));
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const [a,b,c,d]=process.argv.slice(2);
 console.log(JSON.stringify(!a||a==='holdout'?suite(a):trial(Number(a),Number(b),c,d),null,2));
}
