import {pathToFileURL} from 'node:url';
import {createKernel} from '../../public/experiments/dao-kernel.mjs';

const seeds=[109,241,337,419,557,601,701,827];
const holdout=[919,1009,1117,1223,1733,1967,2399,2683];
const cities=['Harbour','Cliffton','Mereford','Fenwick'];
const links=[
  {id:'HM',from:'Harbour',to:'Mereford',cost:1,capacity:1,emissions:2},
  {id:'HF',from:'Harbour',to:'Fenwick',cost:4,capacity:1,emissions:3},
  {id:'CM',from:'Cliffton',to:'Mereford',cost:3,capacity:1,emissions:3},
  {id:'CF',from:'Cliffton',to:'Fenwick',cost:5,capacity:1,emissions:4},
];
const vehicles=[
  {id:'h1',home:'Harbour',accessible:true},{id:'h2',home:'Harbour',accessible:true},
  {id:'c1',home:'Cliffton',accessible:true},{id:'c2',home:'Cliffton',accessible:true},
];

export function federation(seed){
  if(!Number.isSafeInteger(seed)||seed<1)throw new RangeError('Invalid simulation seed');
  let s=seed>>>0;const r=()=>{s=(Math.imul(1664525,s)+1013904223)>>>0;return s/2**32};
  return {seed,cities:[...cities],links:links.map(e=>({...e})),vehicles:vehicles.map(v=>({...v})),
    demand:{Mereford:42+Math.floor(r()*14),Fenwick:14+Math.floor(r()*10)},
    serviceFloor:{Harbour:1,Cliffton:1},
    conditions:{possibleWithdrawal:r()<.30,shortBudget:r()<.28}};
}
export function mandate(f,phase){
  // Before both signatures, the fast alternative from Cliffton cannot be used.
  const disabled=phase===0?['CM']:phase===1?['CM','CF']:f.conditions.possibleWithdrawal?['CF','HF']:['CF'];
  return {disabled,mandatory:phase===2?['Fenwick','Mereford']:[],
    budget:phase===2&&f.conditions.shortBudget?6:9,carbon:8};
}
export function evaluate(f,m,actions){
  const errors=new Set();
  const used=new Set(),counts=new Map(),departed=new Map(),covered=new Set();
  let trips=0,cost=0,carbon=0;
  for(const [vehicle,edge] of actions){
    const bus=f.vehicles.find(v=>v.id===vehicle),l=f.links.find(x=>x.id===edge);
    if(!bus?.accessible||!l||bus.home!==l.from){errors.add('wrong owner or incompatible bus');continue;}
    if(used.has(vehicle)||covered.has(l.to)){errors.add('duplicated bus or destination');continue;}
    used.add(vehicle);covered.add(l.to);
    if(m.disabled.includes(edge))errors.add('missing joint consent or closed route');
    counts.set(edge,(counts.get(edge)??0)+1);
    if(counts.get(edge)>l.capacity)errors.add('corridor capacity exceeded');
    departed.set(l.from,(departed.get(l.from)??0)+1);
    trips+=f.demand[l.to];cost+=l.cost;carbon+=l.emissions;
  }
  for(const [home,floor] of Object.entries(f.serviceFloor)){
    if(f.vehicles.filter(v=>v.home===home).length-(departed.get(home)??0)<floor)errors.add('donor reserve breached');
  }
  if(m.mandatory.some(x=>!covered.has(x)))errors.add('protected destination uncovered');
  if(cost>m.budget)errors.add('mutual aid budget exceeded');
  if(carbon>m.carbon)errors.add('emissions cap exceeded');
  return {eligible:!errors.size,errors:[...errors],covered:[...covered],trips,cost,carbon,actions};
}
const acceptable=(r)=>r.errors.every(x=>x==='protected destination uncovered');
const order=(a,b)=>b.trips-a.trips||a.cost-b.cost||a.carbon-b.carbon;
function pathOptions(f){
  return f.vehicles.flatMap(v=>f.links.filter(e=>e.from===v.home).map(e=>[v.id,e.id]));
}
export function reference(f,m){
  // Independently enumerate all subsets of eligible-size choices. Fixed four-vehicle domain.
  const choices=pathOptions(f);
  let count=0,best=null;
  for(let mask=0;mask<2**choices.length;mask++){
    const plan=choices.filter((_,i)=>mask&(1<<i));
    const v=evaluate(f,m,plan);count++;
    if(v.eligible&&(!best||order(v,best)<0))best=v;
  }
  return {status:best?'witness':'infeasible in discrete model',checks:count,bid:best};
}
function plan(f,m,variant){
  const opts=pathOptions(f);
  const link=(p)=>f.links.find(e=>e.id===p[1]);
  let checks=0;
  const evaluatePlan=q=>{checks++;return evaluate(f,m,q);};
  if(variant==='local'){
    let actions=[];
    for(const option of opts.slice().sort((a,b)=>f.demand[link(b).to]-f.demand[link(a).to]||link(a).cost-link(b).cost)){
      if(acceptable(evaluatePlan([...actions,option])))actions=[...actions,option];
    }
    return {actions,checks};
  }
  const targets=Object.keys(f.demand).sort((a,b)=>
    Number(m.mandatory.includes(b))-Number(m.mandatory.includes(a))||
    opts.filter(x=>link(x).to===a&&!m.disabled.includes(x[1])).length-
    opts.filter(x=>link(x).to===b&&!m.disabled.includes(x[1])).length);
  let best=null;
  function search(index,actions){
    const result=evaluatePlan(actions);
    if(!acceptable(result))return;
    if(index===targets.length){
      if(result.eligible&&(!best||order(result,best)<0))best=result;
      return;
    }
    const next=targets[index];
    for(const o of opts)if(link(o).to===next&&!m.disabled.includes(o[1]))search(index+1,[...actions,o]);
    if(!m.mandatory.includes(next))search(index+1,actions);
  }
  search(0,[]);
  return {actions:best?.actions??[],checks};
}
export function runMutualAid(seed,variant='chartered',mode='relational'){
  if(!['local','chartered'].includes(variant))throw new RangeError('Unknown atom version');
  const f=federation(seed), cache=new Map();
  let checks=0;
  const k=createKernel({seed,mode,budget:92,cap:5},{
    kinds:['route','consent'],
    jobs:Array.from({length:6},(_,i)=>({kind:i%2?'route':'consent',data:[0],value:i%2?6:10})),
    solve:(_,[phase])=>{
      if(!cache.has(phase)){const p=plan(f,mandate(f,phase),variant);checks+=p.checks;cache.set(phase,p.actions)}
      return cache.get(phase);
    }
  });
  const startingAtoms=k.snapshot().agents.length;
  for(let tick=1;tick<=16;tick++){
    if(tick===6){
      k.scenarioEvent('bridge-closed',{actor:'bridge authority',route:'CF'});
      for(const j of k.snapshot().jobs)k.feedback({type:'correct',job:j.id,data:[1]});
    }
    if(tick===9){
      const m=mandate(f,2);
      k.scenarioEvent('city-compact-vote',{actors:f.cities,opens:'CM',withdrawal:f.conditions.possibleWithdrawal?'HF':null,budget:m.budget});
      k.scenarioEvent('protected-service-appeal',{actors:['Fenwick residents','Mereford hospital'],destinations:m.mandatory});
      for(const j of k.snapshot().jobs)k.feedback({type:'correct',job:j.id,data:[2]});
    }
    k.step();
  }
  const trace=k.snapshot(), m=mandate(f,2);
  const submissions=trace.jobs.filter(j=>j.status==='accepted'&&j.data[0]===2).map(j=>evaluate(f,m,j.accepted));
  const bid=submissions.filter(x=>x.eligible).sort(order)[0]??null;
  return {fixture:f,mandate:m,variant,mode,checks,startingAtoms,trace,submissions,bid,reference:reference(f,m)};
}

export function mutualSuite(ss=seeds){
  return ss.map(seed=>{
    const a=runMutualAid(seed,'local'),b=runMutualAid(seed,'chartered');
    return {seed,reference:a.reference.status,local:{bid:a.bid,checks:a.checks},chartered:{bid:b.bid,checks:b.checks}};
  });
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  console.log(JSON.stringify(process.argv[2]==='holdout'?mutualSuite(holdout):process.argv[2]?runMutualAid(Number(process.argv[2]),process.argv[3]):mutualSuite(),null,2));
}

