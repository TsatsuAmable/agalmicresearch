import {createKernel} from './dao-kernel.mjs';

const TEMPLATES = [
  ['centre-am','08:00','Centre',44,0], ['east-am','08:00','East',37,0],
  ['ridge-am','08:00','Ridge',27,0], ['centre-pm','17:00','Centre',42,1],
  ['east-pm','17:00','East',33,1], ['ridge-pm','17:00','Ridge',22,1],
  ['centre-late','23:00','Centre',37,2], ['east-late','23:00','East',27,2],
  ['ridge-late','23:00','Ridge',9,2],
];
const CAPACITY = 48;
const OPERATING_CREDITS = 6;
const TICK_SHOCK = 7;
const TICK_CHALLENGE = 12;
const DEADLINE = 19;

export function makeFixture(seed=17) {
  if (!Number.isSafeInteger(seed) || seed < 1 || seed > 2**32-1) throw new RangeError('Seed must be 1 to 4294967295');
  let n=seed;
  return {town:'Mereford',seed,capacity:CAPACITY,operatingCredits:OPERATING_CREDITS, routes:TEMPLATES.map(([id,time,area,base,slot])=>{
    n=(Math.imul(n,1664525)+1013904223)>>>0;
    return {id,time,area,demand:base+(n%7)-3,slot,cost:1};
  })};
}

export function judgeBid(fixture, rules, departures) {
  const reasons=[];
  const seen=new Set();
  const busy=[0,0,0];
  const covered=new Set();
  let trips=0, cost=0;
  for(const id of departures){
    if(seen.has(id)){reasons.push('duplicate departure');continue;}
    seen.add(id);
    const r=fixture.routes.find(x=>x.id===id);
    if(!r){reasons.push('unknown departure');continue;}
    busy[r.slot]++;
    covered.add(r.area);
    trips+=Math.min(r.demand,fixture.capacity);
    cost+=r.cost;
  }
  if(busy.some(n=>n>rules.fleet))reasons.push('fleet limit exceeded by overlapping departures');
  if(cost>fixture.operatingCredits)reasons.push('operating budget exceeded');
  if(['Centre','East','Ridge'].some(area=>!covered.has(area)))reasons.push('a neighbourhood has no service');
  if(rules.protectLate&&!seen.has('ridge-late'))reasons.push('Ridge loses its last bus');
  return {departures:[...departures],eligible:!reasons.length,trips,cost,reasons};
}

function plan(fixture,kind,[fleet,protect,variant]){
  // A study optimises a different planning objective. The buyer only uses the public rules.
  const score=s=>s.trips + (kind==='coverage' ? s.departures.filter(id=>id.startsWith('ridge')).length*(variant+1)*5 : s.departures.filter(id=>id.startsWith(variant%2?'east':'centre')).length*variant*3);
  const rules={fleet,protectLate:Boolean(protect)};
  let best=null;
  for(let mask=0;mask<2**fixture.routes.length;mask++){
    const bid=judgeBid(fixture,rules,fixture.routes.filter((_,i)=>mask&(1<<i)).map(r=>r.id));
    if(bid.eligible&&(!best||score(bid)>score(best)))best=bid;
  }
  return best?.departures??[];
}

function colony(fixture,mode){
  const rules={fleet:2,protectLate:false};
  const adapter={kinds:['throughput','coverage'],jobs:Array.from({length:8},(_,i)=>({
    kind:i%2===0?'coverage':'throughput',data:[2,0,3-(i>>1)],value:i===7?20:i%2===0?5:8
  })),solve:(kind,params)=>plan(fixture,kind,params)};
  const k=createKernel({mode,seed:fixture.seed,budget:120,cap:6},adapter);
  const initial=k.snapshot();
  const snapshots=[initial];
  function revise(){
    for(const j of k.snapshot().jobs)k.feedback({type:'correct',job:j.id,data:[rules.fleet,Number(rules.protectLate),j.data[2]]});
  }
  let unprotected=null;
  for(let tick=1;tick<=DEADLINE;tick++){
    if(tick===TICK_SHOCK){
      rules.fleet--;
      k.scenarioEvent('vehicle-withdrawn',{fleet:rules.fleet,effectiveTick:tick});
      revise();
      unprotected=judgeBid(fixture,rules,plan(fixture,'throughput',[rules.fleet,0,0]));
    }
    if(tick===TICK_CHALLENGE){
      k.scenarioEvent('resident-challenge',{actor:'Ridge resident',request:'Keep the last bus home',effectiveTick:tick});
      rules.protectLate=true;
      k.scenarioEvent('service-floor-updated',{actor:'municipal principal',protectLate:true,effectiveTick:tick});
      revise();
    }
    k.step();
    snapshots.push(k.snapshot());
  }
  const kernel=k.snapshot();
  const candidates=kernel.jobs.filter(j=>j.status==='accepted'&&j.revision===3)
    .map(j=>({...judgeBid(fixture,rules,j.accepted),job:j.id,producer:j.producer,study:j.kind}));
  const bid=candidates.filter(b=>b.eligible).sort((a,b)=>b.trips-a.trips||a.job.localeCompare(b.job))[0]??null;
  return {initial,kernel,snapshots,rules,candidates,bid,unprotected};
}

export function awardContract(bids){
  const rank=Object.entries(bids).filter(([,b])=>b?.eligible).sort((a,b)=>b[1].trips-a[1].trips);
  if(!rank.length)return {winner:null,reason:'no eligible bid'};
  if(rank.length>1&&rank[0][1].trips===rank[1][1].trips)return {winner:null,reason:'tie'};
  return {winner:rank[0][0],reason:'most trips among eligible, verified bids'};
}

export function runTrial({seed=17,contest=false}={}){
  const fixture=makeFixture(seed);
  const colonies=Object.fromEntries(['performance','relational'].map(mode=>[mode,colony(fixture,mode)]));
  return {fixture,deadline:DEADLINE,events:{fleetShock:TICK_SHOCK,challenge:TICK_CHALLENGE},colonies,
    contract:contest?awardContract(Object.fromEntries(Object.entries(colonies).map(([mode,r])=>[mode,r.bid]))):null};
}
