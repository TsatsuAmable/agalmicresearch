import {pathToFileURL} from 'node:url';
import {createKernel} from '../../public/experiments/dao-kernel.mjs';

const main=[200,221,242,263,304,325,346,367];
const holdout=[412,429,450,471,516,533,554,575];
const paths=[
 ['clinic-central',0,['North','Central','Delta'],1,1,'A'],
 ['clinic-direct',0,['North','Delta'],2,3,'A'],
 ['clinic-coastal',0,['North','Coast','Delta'],4,2,'A'],
 ['night-central',1,['North','Central','Ridge'],1,1,'B'],
 ['night-coastal',1,['North','Coast','Ridge'],3,2,'B'],
 ['night-direct',1,['North','Ridge'],5,3,'B'],
 ['extra-coastal',2,['North','Coast','Delta'],3,2,'A'],
 ['extra-direct',2,['North','Delta'],7,3,'A'],
].map(([id,duty,nodes,cost,carbon,credential])=>({id,duty,nodes,cost,carbon,credential}));

export function makeContinent(seed){
 if(!Number.isSafeInteger(seed)||seed<1)throw new RangeError('Invalid simulation seed');
 let n=seed>>>0;
 const draw=()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)>>>26);
 const trips=[30+draw()%13,17+draw()%10,45+draw()%16];
 const routes=paths.map(x=>({...x,nodes:[...x.nodes],cost:x.cost+(draw()%2)}));
 return {seed,case:seed%4,states:['North','Central','Coast','Delta','Ridge'],routes,trips,fleet:4,retained:1};
}

export function treaty(f,phase){
 const final=phase===2, localDirect=f.case===0&&Math.floor(f.seed/4)%2===1;
 return {
  phase, min:phase===0?[false,false,false]:phase===1?[true,false,false]:[true,true,false],
  budget:final?13:16, carbon:8, grantActive:true,
  exportDenied:final&&!localDirect?['North>Delta']:[],
  transitDenied:phase===0?[]:final&&f.case===1?['Central','Coast']:['Central'],
  recognized:{Delta:final&&f.case===2?[]:['A'],Ridge:['B']},
  capacity:{'North>Coast':final&&f.case===3?1:2,'North>Central':2,'North>Delta':1,'North>Ridge':1},
 };
}

const legs=p=>p.nodes.slice(1).map((to,i)=>p.nodes[i]+'>'+to);
function permit(r,p){
 const reasons=[];
 if(!r.grantActive)reasons.push('joint grant unavailable');
 if(r.exportDenied.includes(legs(p)[0]))reasons.push('origin export consent withheld');
 if(p.nodes.slice(1,-1).some(x=>r.transitDenied.includes(x)))reasons.push('transit consent withheld');
 if(!r.recognized[p.nodes.at(-1)]?.includes(p.credential))reasons.push('destination credential recognition withheld');
 return reasons;
}

export function judgeContinental(f,r,plan){
 const errors=new Set(), traffic={};let cost=0,carbon=0,trips=0,exports=0;
 if(!Array.isArray(plan)||plan.length!==r.min.length)return {eligible:false,errors:['incorrect plan length'],cost,carbon,trips};
 for(const [i,id] of plan.entries()){
  if(id===null){if(r.min[i])errors.add('protected arrival not served');continue;}
  const p=f.routes.find(x=>x.id===id&&x.duty===i);
  if(!p){errors.add('unknown or mismatched service');continue;}
  for(const e of permit(r,p))errors.add(e);
  for(const leg of legs(p))traffic[leg]=(traffic[leg]??0)+1;
  cost+=p.cost;carbon+=p.carbon;trips+=f.trips[i];exports++;
 }
 if(exports>f.fleet-f.retained)errors.add('home reserve breached');
 if(Object.entries(traffic).some(([leg,n])=>n>(r.capacity[leg]??1)))errors.add('shared corridor capacity exceeded');
 if(cost>r.budget)errors.add('joint budget exceeded');
 if(carbon>r.carbon)errors.add('emissions cap exceeded');
 return {eligible:!errors.size,errors:[...errors],cost,carbon,trips,traffic};
}

const better=(a,b)=>!b||a.trips>b.trips||a.trips===b.trips&&(a.cost<b.cost||a.cost===b.cost&&a.carbon<b.carbon);
function exact(f,r){
 // Enumerate the whole small catalogue, regardless of permit beliefs or search order.
 const menu=r.min.map((_,i)=>[null,...f.routes.filter(p=>p.duty===i).map(p=>p.id)]);
 let checks=0,best=null;
 for(const a of menu[0])for(const b of menu[1])for(const c of menu[2]){
  const plan=[a,b,c],q=judgeContinental(f,r,plan);checks++;
  if(q.eligible&&better(q,best))best={...q,plan};
 }
 return {checks,best,status:best?'witness':'infeasible in discrete model'};
}

function dispatch(f,r,variant,limit){
 let earlyChecks=0, candidateChecks=0, best=null;
 const menu=r.min.map((required,i)=>{
  const m=f.routes.filter(p=>p.duty===i).sort((a,b)=>a.cost-b.cost||a.carbon-b.carbon||a.id.localeCompare(b.id));
  const ids=m.filter(p=>{
   if(variant==='late')return true;
   earlyChecks++;
   return !permit(r,p).length;
  }).map(p=>p.id);
  return required?ids:[...ids,null];
 });
 all:for(const a of menu[0])for(const b of menu[1])for(const c of menu[2]){
  if(candidateChecks===limit)break all;
  const plan=[a,b,c],q=judgeContinental(f,r,plan);candidateChecks++;
  if(q.eligible&&better(q,best))best={...q,plan};
 }
 return {plan:best?.plan??[null,null,null],earlyChecks,candidateChecks};
}

export function runContinent(seed,variant='federated',limit=7){
 if(!['late','federated'].includes(variant)||!Number.isSafeInteger(limit)||limit<1)throw new RangeError('Invalid planner or budget');
 const f=makeContinent(seed),cache=new Map();
 const k=createKernel({seed,mode:'relational',budget:100,cap:6},{
  kinds:['dispatch','treaty'],
  jobs:Array.from({length:6},(_,i)=>({kind:i%2?'dispatch':'treaty',data:[0],value:i%2?8:12})),
  solve:(_,[phase])=>{
   if(!cache.has(phase))cache.set(phase,dispatch(f,treaty(f,phase),variant,limit));
   return cache.get(phase).plan;
  },
 });
 const initialAtoms=k.snapshot().agents.length;
 const revise=phase=>{for(const j of k.snapshot().jobs)k.feedback({type:'correct',job:j.id,data:[phase]});};
 for(let tick=1;tick<=16;tick++){
  if(tick===6){
   k.scenarioEvent('transit-hold',{actor:'Central authority',grantRemainsActive:true});revise(1);
  }
  if(tick===9){
   const r=treaty(f,2);
   k.scenarioEvent('protected-arrival-appeal',{actors:['Delta clinic','Ridge night riders'],required:['clinic','night']});
   k.scenarioEvent('sovereign-decisions-recorded',{exportDenied:r.exportDenied,transitDenied:r.transitDenied,recognized:r.recognized});revise(2);
  }
  k.step();
 }
 const trace=k.snapshot(),mandate=treaty(f,2);
 const bid=trace.jobs.filter(j=>j.status==='accepted'&&j.data[0]===2)
  .map(j=>({...judgeContinental(f,mandate,j.accepted),plan:j.accepted}))
  .filter(x=>x.eligible).reduce((a,b)=>better(b,a)?b:a,null);
 return {f,mandate,variant,limit,initialAtoms,trace,bid,
  work:[...cache].map(([phase,{earlyChecks,candidateChecks}])=>({phase,earlyChecks,candidateChecks})),
  reference:exact(f,mandate)};
}

export function continentalSuite(split='main'){
 if(!['main','holdout'].includes(split))throw new RangeError('Unknown split');
 return (split==='main'?main:holdout).map(seed=>{
  const a=runContinent(seed,'late'),b=runContinent(seed,'federated'),c=runContinent(seed,'late',27);
  const result=x=>({bid:x.bid,work:x.work});
  return {seed,case:a.f.case,reference:a.reference,late:result(a),federated:result(b),lateWide:result(c)};
 });
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const [arg,variant]=process.argv.slice(2);
 console.log(JSON.stringify(!arg||arg==='holdout'?continentalSuite(arg):runContinent(Number(arg),variant),null,2));
}
