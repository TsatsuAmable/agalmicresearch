import {pathToFileURL} from 'node:url';
import {createKernel} from '../../public/experiments/dao-kernel.mjs';

const MAIN=[100,209,310,403,504,601,702,811];
const HOLDOUT=[908,1009,1102,1203,1300,1409,1510,1603];
const links=[
 ['HM',0,0,2,1,1],['HR',0,1,1,4,2],['HI',0,2,1,5,2],
 ['MM',1,0,2,2,1],['MI',1,2,1,3,2],['MR',1,1,1,3,2],['MB',1,3,1,5,2],
 ['NM',2,0,1,1,1],['NB',2,3,1,2,2],
].map(([id,from,to,max,cost,carbon])=>({id,from,to,max,cost,carbon}));

export function makeNation(seed){
 if(!Number.isSafeInteger(seed)||seed<1)throw new RangeError('Invalid simulation seed');
 let state=seed>>>0;
 const rand=()=>{state=(Math.imul(1664525,state)+1013904223)>>>0;return state/2**32};
 const price=[32+Math.floor(rand()*8),11+Math.floor(rand()*5),15+Math.floor(rand()*5),18+Math.floor(rand()*5)];
 const scenario=seed%4;
 return {seed,donors:['West Coast','Midlands','Uplands'],fleet:[5,4,3],localFloor:[3,2,2],
   recipients:['Metro','Rural','Island','Border'],serviceCap:[3,2,2,2],price,
   links:links.map(a=>({...a})),scenario,actors:['three regional councils','national coordination board','rural clinic','island residents','border accessibility panel']};
}
export function rules(f,phase){
 const final=phase===2;
 return {phase,disabled:phase===0?['HI','MB']:phase===1?['HI','MB','MI']:
   ['HI','MB',...(f.scenario===3?['NB']:[])],
   min:final?[1,1,1,1]:phase===1?[0,0,0,1]:[0,0,0,0],
   budget:final&&f.scenario===1?8:13,carbon:final&&f.scenario===2?6:11};
}
export function judgeNational(f,rule,p){
 const demand=[0,0,0,0],exports=[0,0,0],errors=new Set();
 let cost=0,carbon=0,trips=0;
 if(p.length!==f.links.length) return {eligible:false,errors:['incorrect plan length'],trips,cost,carbon,demand,exports};
 for(let i=0;i<p.length;i++){
  const a=f.links[i],n=p[i];
  if(!Number.isInteger(n)||n<0||n>a.max){errors.add('illegal corridor quantity');continue;}
  if(!n)continue;
  if(rule.disabled.includes(a.id))errors.add('unratified or closed link');
  demand[a.to]+=n;exports[a.from]+=n;trips+=n*f.price[a.to];cost+=n*a.cost;carbon+=n*a.carbon;
 }
 if(exports.some((x,i)=>x>f.fleet[i]-f.localFloor[i]))errors.add('regional retained-service floor breached');
 if(demand.some((x,i)=>x>f.serviceCap[i]))errors.add('destination capacity exceeded');
 if(cost>rule.budget)errors.add('national expenditure cap breached');
 if(carbon>rule.carbon)errors.add('national carbon cap breached');
 if(demand.some((x,i)=>x<rule.min[i]))errors.add('statutory destination floor unmet');
 return {eligible:!errors.size,errors:[...errors],trips,cost,carbon,demand,exports};
}
const better=(a,b)=>!b||a.trips>b.trips||(a.trips===b.trips&&(a.cost<b.cost||(a.cost===b.cost&&a.carbon<b.carbon)));
const safePartial=r=>r.errors.every(e=>e==='statutory destination floor unmet');

export function exactNational(f,r){
 const plan=f.links.map(()=>0);
 const radix=f.links.map(x=>r.disabled.includes(x.id)?1:x.max+1);
 const total=radix.reduce((a,b)=>a*b,1);
 let best=null;
 for(let i=0;i<total;i++){
  let n=i;
  for(let j=0;j<plan.length;j++){plan[j]=n%radix[j];n=Math.floor(n/radix[j]);}
  const v=judgeNational(f,r,plan);
  if(v.eligible&&better(v,best))best={...v,plan:[...plan]};
 }
 return {checks:total,status:best?'witness':'infeasible in discrete model',best};
}
function dispatch(f,r,variant){
 const p=f.links.map(()=>0);
 const indices=f.links.map((_,i)=>i).filter(i=>!r.disabled.includes(f.links[i].id));
 const rank=(i,j)=>f.price[f.links[j].to]-f.price[f.links[i].to]||f.links[i].cost-f.links[j].cost;
 const degree=i=>indices.filter(j=>f.links[j].to===f.links[i].to).length;
 let checks=0,best=null;
 const check=()=>{checks++;return judgeNational(f,r,p);};
 if(variant==='throughput'){
  for(const i of indices.sort(rank))
   for(let n=1;n<=f.links[i].max;n++){p[i]=n;if(!safePartial(check())){p[i]=n-1;break;}}
  return {plan:p,checks};
 }
 indices.sort((i,j)=>Number(Boolean(r.min[f.links[j].to]))-Number(Boolean(r.min[f.links[i].to]))||degree(i)-degree(j)||rank(i,j));
 function visit(offset){
  const q=check();
  if(!safePartial(q))return;
  if(offset===indices.length){if(q.eligible&&better(q,best))best={...q,plan:[...p]};return;}
  for(let k=0;k<r.min.length;k++){
   const stillPossible=q.demand[k]+indices.slice(offset).filter(i=>f.links[i].to===k).reduce((s,i)=>s+f.links[i].max,0);
   if(stillPossible<r.min[k])return;
  }
  const i=indices[offset];
  for(let n=0;n<=f.links[i].max;n++){p[i]=n;visit(offset+1);}
  p[i]=0;
 }
 visit(0);
 return {plan:best?.plan??p,checks};
}
export function diagnoseNation(f,m){
 const official=exactNational(f,m);
 const allowedAlternatives=official.best?[]:[
  {type:'budget amendment',m:{...m,budget:m.budget+3}},
  {type:'emissions amendment',m:{...m,carbon:m.carbon+3}},
  {type:'regional consent amendment',m:{...m,disabled:m.disabled.filter(x=>x!=='NB')}},
 ].filter(({m})=>exactNational(f,m).best).map(({type})=>type);
 const withoutDestinationFloors=exactNational(f,{...m,min:m.min.map(()=>0)}).best;
 return {...official,allowedAlternatives,withoutDestinationFloors,protectedServiceTripGap:official.best&&withoutDestinationFloors?withoutDestinationFloors.trips-official.best.trips:null};
}
export function runNation(seed,variant='reserve'){
 if(!['throughput','reserve'].includes(variant))throw new RangeError('Unknown planner');
 const f=makeNation(seed),cache=new Map();
 let checks=0;
 const k=createKernel({seed,mode:'relational',budget:100,cap:6},{
  kinds:['dispatch','mandate'],
  jobs:Array.from({length:6},(_,i)=>({kind:i%2?'dispatch':'mandate',data:[0],value:i%2?8:12})),
  solve:(_,[phase])=>{
   if(!cache.has(phase)){const p=dispatch(f,rules(f,phase),variant);checks+=p.checks;cache.set(phase,p.plan);}
   return cache.get(phase);
  }
 });
 const initialAtoms=k.snapshot().agents.length;
 const revise=(phase)=>{for(const j of k.snapshot().jobs)k.feedback({type:'correct',job:j.id,data:[phase]});};
 for(let tick=1;tick<=16;tick++){
  if(tick===6){k.scenarioEvent('regional-corridor-hold',{actor:'Midlands council',link:'MI'});revise(1);}
  if(tick===9){
   k.scenarioEvent('national-floor-adopted',{actor:'national board',recipients:f.recipients});
   k.scenarioEvent('regional-consent-recorded',{actor:'Uplands council',borderExport:f.scenario!==3});
   revise(2);
  }
  k.step();
 }
 const trace=k.snapshot(),m=rules(f,2);
 const ranked=trace.jobs.filter(j=>j.status==='accepted'&&j.data[0]===2).map(j=>({...judgeNational(f,m,j.accepted),plan:j.accepted}));
 const bid=ranked.filter(x=>x.eligible).reduce((a,b)=>better(b,a)?b:a,null);
 return {fixture:f,mandate:m,variant,checks,initialAtoms,trace,bid,reference:diagnoseNation(f,m)};
}
export function nationSuite(seeds=MAIN){
 return seeds.map(seed=>{
  const a=runNation(seed,'throughput'),b=runNation(seed,'reserve');
  return {seed,scenario:a.fixture.scenario,reference:a.reference,throughput:{bid:a.bid,checks:a.checks},reserve:{bid:b.bid,checks:b.checks}};
 });
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 console.log(JSON.stringify(process.argv[2]==='holdout'?nationSuite(HOLDOUT):process.argv[2]?runNation(Number(process.argv[2]),process.argv[3]):nationSuite(),null,2));
}

