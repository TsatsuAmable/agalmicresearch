import {pathToFileURL} from 'node:url';
import {createKernel} from '../../public/experiments/dao-kernel.mjs';

const groups=['clinic','food','commercial'];
const main=[300,321,342,363,404,425,446,467];
const holdout=[508,529,550,571,612,633,654,675];
const catalogue=[
 ['clinic-cheap',0,'West','Island',2,3,2,1,'portClinic'],
 ['clinic-hub',0,'West','Island',2,3,5,2,'clinicReciprocal'],
 ['clinic-direct',0,'West','Island',null,3,7,4,'clinicDirect'],
 ['food-cheap',1,'South','Plateau',2,3,2,1,'foodExpress'],
 ['food-hub',1,'South','Plateau',2,3,4,2,'foodReciprocal'],
 ['food-late',1,'South','Plateau',3,4,5,2,'foodReciprocal'],
 ['commercial-hub',2,'South','Eastern Market',3,5,3,2,'commercialMarket'],
 ['commercial-direct',2,'South','Eastern Market',null,5,8,4,'commercialMarket'],
].map(([id,duty,origin,destination,hub,arrival,cost,carbon,certificate])=>
 ({id,duty,origin,destination,hub,arrival,cost,carbon,certificate}));

export function worldFixture(seed){
 if(!Number.isSafeInteger(seed)||seed<1)throw new RangeError('Invalid simulation seed');
 let s=seed>>>0;
 const draw=n=>{s=(Math.imul(1664525,s)+1013904223)>>>0;return (s>>>21)%n;};
 return {seed,case:seed%4,blocs:['Western Export Compact','Southern Freight Accord','Meridian Port Charter','Eastern Import Union'],
  routes:catalogue.map(r=>({...r,cost:r.cost+draw(2)})),
  trips:[25+draw(20),31+draw(13),40+draw(30)],budget:15+draw(3),fleet:{West:2,South:3},retained:{West:1,South:1}};
}

export function worldRules(f,phase){
 const final=phase===2;
 return {phase,required:[phase>0,final,false],deadline:[3,final&&f.case===3?3:4,5],carbon:8,budget:f.budget,
  hubCapacity:{2:1,3:1},
  // Inclusive expiry values in dispatch slots; the separate kernel tick models the planning timeline.
  expiry:{westExport:5,southExport:5,islandImport:3,plateauImport:4,portClinic:phase===0?2:1,
   clinicReciprocal:final&&[1,2].includes(f.case)?1:3,clinicDirect:final&&f.case===2?3:1,
   foodExpress:final?1:2,foodReciprocal:3,commercialMarket:5}};
}

function authorizations(p){
 const origin=p.origin==='West'?'westExport':'southExport';
 const start=[[origin,0],[p.certificate,p.hub??p.arrival]];
 return p.duty===2?start:[...start,[p.duty===0?'islandImport':'plateauImport',p.arrival]];
}

function routeErrors(r,p,checkAtHandoff=true){
 const errors=authorizations(p).flatMap(([certificate,time])=>{
  if(!Object.hasOwn(r.expiry,certificate))return [certificate+' not granted'];
  return (checkAtHandoff?time:0)<=r.expiry[certificate]?[]:[certificate+' expired at handoff'];
 });
 if(p.arrival>r.deadline[p.duty])errors.push(groups[p.duty]+' misses deadline');
 return errors;
}

export function judgeWorld(f,r,plan){
 if(!Array.isArray(plan)||plan.length!==groups.length)return {eligible:false,errors:['incorrect schedule size']};
 const errors=new Set(),slots={},exports={West:0,South:0};let cost=0,carbon=0,trips=0;
 for(let i=0;i<plan.length;i++){
  if(plan[i]===null){if(r.required[i])errors.add(groups[i]+' obligation unserved');continue;}
  const p=f.routes.find(p=>p.duty===i&&p.id===plan[i]);
  if(!p){errors.add('unknown route or cargo mismatch');continue;}
  for(const e of routeErrors(r,p))errors.add(e);
  if(p.hub!==null)slots[p.hub]=(slots[p.hub]??0)+1;
  exports[p.origin]++;cost+=p.cost;carbon+=p.carbon;trips+=f.trips[i];
 }
 for(const [slot,count] of Object.entries(slots))if(count>(r.hubCapacity[slot]??0))errors.add('hub capacity at slot '+slot);
 for(const [origin,count] of Object.entries(exports))if(count>f.fleet[origin]-f.retained[origin])errors.add(origin+' retained capacity breached');
 if(cost>r.budget)errors.add('joint budget exceeded');
 if(carbon>r.carbon)errors.add('carbon cap exceeded');
 return {eligible:!errors.size,errors:[...errors],cost,carbon,trips,slots,exports};
}

function better(a,b){
 return !b||a.trips>b.trips||a.trips===b.trips&&(a.cost<b.cost||a.cost===b.cost&&a.carbon<b.carbon);
}

export function exactWorld(f,r){
 const rows=groups.map((_,i)=>[null,...f.routes.filter(p=>p.duty===i).map(p=>p.id)]);
 const count=rows.reduce((a,b)=>a*b.length,1);
 let best=null;
 for(let n=0;n<count;n++){
  let index=n;
  const plan=rows.map(row=>{const x=row[index%row.length];index=Math.floor(index/row.length);return x;});
  const q=judgeWorld(f,r,plan);
  if(q.eligible&&better(q,best))best={...q,plan};
 }
 return {checks:count,best,status:best?'witness':'infeasible in enumerated catalogue'};
}

function planDispatch(f,r,variant,limit){
 let probes=0,checks=0,best=null;
 const choices=groups.map((_,i)=>{
  const ids=f.routes.filter(p=>p.duty===i).filter(p=>{
   probes++;return !routeErrors(r,p,variant==='timed').length;
  }).sort((a,b)=>a.cost-b.cost||a.arrival-b.arrival||a.id.localeCompare(b.id)).map(p=>p.id);
  return r.required[i]?ids:[...ids,null];
 });
 candidates:for(const a of choices[0])for(const b of choices[1])for(const c of choices[2]){
  if(checks===limit)break candidates;
  const plan=[a,b,c],q=judgeWorld(f,r,plan);checks++;
  if(q.eligible&&better(q,best))best={...q,plan};
 }
 return {plan:best?.plan??[null,null,null],checks,probes};
}

export function runWorld(seed,variant='timed',limit=9){
 if(!['snapshot','timed'].includes(variant)||!Number.isSafeInteger(limit)||limit<1)throw new RangeError('Invalid planner or budget');
 const f=worldFixture(seed),cache=new Map();
 const k=createKernel({seed,mode:'relational',budget:100,cap:6},{
  kinds:['schedule','verify-window'],
  jobs:Array.from({length:6},(_,i)=>({kind:i%2?'schedule':'verify-window',data:[0],value:10})),
  solve:(_,[phase])=>{
   if(!cache.has(phase))cache.set(phase,planDispatch(f,worldRules(f,phase),variant,limit));
   return cache.get(phase).plan;
  },
 });
 const initialAtoms=k.snapshot().agents.length;
 const revise=phase=>{for(const j of k.snapshot().jobs)k.feedback({type:'correct',job:j.id,data:[phase]});};
 for(let tick=1;tick<=16;tick++){
  if(tick===6){
   k.scenarioEvent('port-window-shortened',{actor:'Meridian Port Charter',portClinicExpiresAt:1});
   k.scenarioEvent('clinic-service-protected',{actor:'Island clinic network'});revise(1);
  }
  if(tick===9){
   const rules=worldRules(f,2);
   k.scenarioEvent('independent-renewal-recorded',{actor:'Eastern Import Union',expiry:rules.expiry});
   k.scenarioEvent('food-access-appeal-upheld',{actor:'Plateau food council',deadline:rules.deadline[1]});revise(2);
  }
  k.step();
 }
 const trace=k.snapshot(),r=worldRules(f,2);
 const bid=trace.jobs.filter(j=>j.status==='accepted'&&j.data[0]===2)
  .map(j=>({...judgeWorld(f,r,j.accepted),plan:j.accepted})).filter(q=>q.eligible).reduce((a,b)=>better(b,a)?b:a,null);
 return {f,r,variant,limit,initialAtoms,trace,bid,work:[...cache].map(([phase,{checks,probes}])=>({phase,checks,probes})),reference:exactWorld(f,r)};
}

export function worldSuite(split='main'){
 if(!['main','holdout'].includes(split))throw new RangeError('Unknown split');
 return (split==='main'?main:holdout).map(seed=>{
  const a=runWorld(seed,'snapshot'),b=runWorld(seed),c=runWorld(seed,'snapshot',48);
  const result=x=>({bid:x.bid,work:x.work});
  return {seed,case:a.f.case,reference:a.reference,snapshot:result(a),timed:result(b),wide:result(c)};
 });
}

if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const [arg,variant]=process.argv.slice(2);
 console.log(JSON.stringify(!arg||arg==='holdout'?worldSuite(arg):runWorld(Number(arg),variant),null,2));
}
