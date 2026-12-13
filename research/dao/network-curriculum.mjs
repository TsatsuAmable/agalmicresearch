import {pathToFileURL} from 'node:url';
import {createKernel} from '../../public/experiments/dao-kernel.mjs';

export const SEEDS=[11,17,29,41,53,67,73,89];
const STOPS=['Ridge','East','Harbour','Clinic','North'];
const PLAYERS=[['Cooperative','relational',0],['Municipal','performance',1],['Independent','relational',2]];
const SLOTS=['early','midday','late'];
const close=16;

function random(seed){
  let x=seed>>>0;
  return ()=>{x=(Math.imul(1664525,x)+1013904223)>>>0;return x/2**32};
}

export function createTown(seed,stage){
  if(!Number.isSafeInteger(seed)||seed<1||![0,1,2].includes(stage))throw new RangeError('Invalid curriculum seed or stage');
  const r=random(seed);
  const districts=STOPS.slice(0,stage+3);
  const buses=[
    {id:'A',seats:38,accessible:true,electric:true,maxKm:30},
    {id:'B',seats:44,accessible:true,electric:false,maxKm:90},
    {id:'C',seats:52,accessible:false,electric:false,maxKm:90},
    {id:'D',seats:28,accessible:true,electric:true,maxKm:34},
    {id:'E',seats:34,accessible:true,electric:false,maxKm:90},
  ].slice(0,stage===2?5:4);
  const runs=SLOTS.flatMap((slot,period)=>districts.map((district,area)=>({
    id:district.toLowerCase()+'-'+slot,slot,period,district,
    demand:19+Math.floor(r()*28)+(period===0?7:0),
    access:district==='Clinic'||district==='Ridge'?2+Math.floor(r()*4):0,
    km:8+area+Math.floor(r()*5),cost:3+area
  })));
  return {seed,stage,districts,buses,runs,baseline:{budget:stage===0?33:stage===1?42:52,carbon:stage===0?150:stage===1?82:99}};
}

function rules(t,phase){
  const lost=t.stage>0&&phase>=1?'C':null;
  const requested=phase>=2?['ridge-late',...(t.stage===2?['clinic-early']:[])]:[];
  return {...t.baseline,lost,requested};
}

export function judgeNetwork(t,rule,plan){
  const violations=new Set(), runSet=new Set(), time=new Set(), covered=new Set(), accessSet=new Set(), mileage=new Map();
  let trips=0,access=0,cost=0,carbon=0;
  for(const {run:rid,bus:bid} of plan){
    const run=t.runs.find(x=>x.id===rid),bus=t.buses.find(x=>x.id===bid);
    if(!run||!bus||bid===rule.lost){violations.add('unavailable bus or route');continue;}
    const simultaneous=bid+'/'+run.slot;
    if(time.has(simultaneous)||runSet.has(rid)){violations.add('duplicate route or simultaneous bus assignment');continue;}
    time.add(simultaneous);runSet.add(rid);covered.add(run.district);
    if(bus.accessible)accessSet.add(rid);
    mileage.set(bid,(mileage.get(bid)??0)+run.km);
    trips+=Math.min(bus.seats,run.demand-(bus.accessible?0:run.access));
    access+=bus.accessible?Math.min(run.access,bus.seats):0;
    cost+=run.cost;carbon+=bus.electric?0:run.km*2;
  }
  for(const [id,km] of mileage)if(km>t.buses.find(b=>b.id===id).maxKm)violations.add('vehicle range or duty distance exceeded');
  if(cost>rule.budget)violations.add('operating budget exceeded');
  if(carbon>rule.carbon)violations.add('carbon cap exceeded');
  if(t.districts.some(d=>!covered.has(d)))violations.add('district has no service');
  if(rule.requested.some(x=>!accessSet.has(x)))violations.add('protected accessible service missing');
  return {eligible:!violations.size,violations:[...violations],trips,access,cost,carbon,covered:[...covered],plan};
}

function planNetwork(t,rule,profile,upgrade){
  // Same legal gate for both versions. The upgrade only improves the atom's local search over plans.
  const rank=x=>x.trips+(profile===1?3:1)*x.access-(profile===2?.48:.14)*x.carbon-.4*x.cost+
    8*x.covered.length;
  const cases=new Map(t.runs.map(r=>[r.id,r]));
  let nodes=0,beam=[{plan:[],score:0}];
  const width=upgrade?16:2;
  for(const slot of SLOTS){
    for(const run of t.runs.filter(x=>x.slot===slot)){
      const next=[];
      for(const q of beam){
        const used=new Set(q.plan.filter(a=>cases.get(a.run).slot===slot).map(a=>a.bus));
        const allowed=t.buses.filter(b=>!used.has(b.id)&&b.id!==rule.lost&&(!rule.requested.includes(run.id)||b.accessible));
        for(const bus of [...allowed,null]){
          const plan=bus?[...q.plan,{run:run.id,bus:bus.id}]:q.plan;
          const j=judgeNetwork(t,rule,plan);nodes++;
          if(j.violations.some(v=>!['district has no service','protected accessible service missing'].includes(v)))continue;
          if(rule.requested.includes(run.id)&&!bus)continue;
          next.push({plan,score:rank(j)});
        }
      }
      beam=next.sort((a,b)=>b.score-a.score).slice(0,width);
    }
  }
  const options=beam.map(x=>judgeNetwork(t,rule,x.plan)).sort((a,b)=>Number(b.eligible)-Number(a.eligible)||rank(b)-rank(a));
  const best=options[0];
  if(upgrade==='guarded'&&!best?.eligible){
    const fallback=findWitness(t,rule);
    nodes+=fallback.nodes;
    if(fallback.bid)return {plan:fallback.bid.plan,nodes};
  }
  return {plan:best?.plan??[],nodes};
}

function coalition(t,player,upgrade){
  const [name,mode,offset]=player;
  let studiedNodes=0;
  const cache=new Map();
  const adapter={
    kinds:['operations','access'],
    jobs:Array.from({length:8},(_,i)=>({kind:i%2?'access':'operations',data:[0,(i+offset)%3],value:6+(i%3)})),
    solve:(kind,[phase,profile])=>{
      const p=kind==='access'?(profile+1)%3:profile;
      const key=phase+'/'+p;
      if(!cache.has(key)){
        const result=planNetwork(t,rules(t,phase),p,upgrade);
        studiedNodes+=result.nodes;cache.set(key,result.plan);
      }
      return cache.get(key);
    }
  };
  const k=createKernel({seed:t.seed,mode,budget:120,cap:6},adapter);
  const initialAgents=k.snapshot().agents.length;
  const phases=[];
  const revise=phase=>{for(const j of k.snapshot().jobs)k.feedback({type:'correct',job:j.id,data:[phase,j.data[1]]})};
  for(let tick=1;tick<=close;tick++){
    if(tick===7&&t.stage>0){
      k.scenarioEvent('fleet-disruption',{actor:'fleet controller',bus:'C',effectiveTick:tick});revise(1);
    }
    if(tick===10){
      k.scenarioEvent('stakeholder-appeal',{actor:'Ridge residents',request:'Accessible last bus',effectiveTick:tick});
      if(t.stage===2)k.scenarioEvent('stakeholder-appeal',{actor:'clinic schedulers',request:'Accessible first arrival',effectiveTick:tick});
      k.scenarioEvent('mandate-revision',{actor:'municipal buyer',required:rules(t,2).requested,effectiveTick:tick});
      revise(2);
    }
    k.step();
    const s=k.snapshot();
    phases.push({tick,agents:s.agents.filter(a=>a.active).length,accepted:s.metrics.accepted});
  }
  const kernel=k.snapshot();
  const candidates=kernel.jobs.filter(x=>x.status==='accepted'&&x.data[0]===2)
    .map(x=>({...judgeNetwork(t,rules(t,2),x.accepted),producedBy:x.producer,job:x.id}));
  const bid=candidates.filter(x=>x.eligible).sort(order)[0]??null;
  return {name,mode,upgrade,initialAgents,bid,phases,studiedNodes,kernel};
}

const order=(a,b)=>b.trips-a.trips||b.access-a.access||a.carbon-b.carbon||a.cost-b.cost;
export function procure(colonies){
  const bids=colonies.filter(x=>x.bid?.eligible).sort((a,b)=>order(a.bid,b.bid));
  if(!bids.length)return {winner:null,reason:'no eligible bid'};
  if(bids.length>1&&!order(bids[0].bid,bids[1].bid))return {winner:null,reason:'tie'};
  return {winner:bids[0].name,reason:'trips, then accessibility, carbon and cost'};
}

export function runNetwork(seed=17,stage=2,upgrade=false){
  const town=createTown(seed,stage);
  const colonies=PLAYERS.slice(0,stage===2?3:2).map(p=>coalition(town,p,upgrade));
  return {town,rules:rules(town,2),colonies,award:procure(colonies)};
}

// A found witness proves feasibility. Hitting the cap does not prove infeasibility.
export function findWitness(t,rule,cap=12000){
  const mandatory=new Set(rule.requested);
  const candidates=t.runs.slice().sort((a,b)=>Number(mandatory.has(b.id))-Number(mandatory.has(a.id))||a.cost-b.cost||a.period-b.period);
  let nodes=0;
  function visit(i,plan){
    if(nodes>=cap)return null;
    nodes++;
    const verdict=judgeNetwork(t,rule,plan);
    if(verdict.eligible)return verdict;
    if(i===candidates.length||verdict.violations.some(v=>!['district has no service','protected accessible service missing'].includes(v)))return null;
    const run=candidates[i];
    const used=new Set(plan.filter(a=>t.runs.find(x=>x.id===a.run).slot===run.slot).map(a=>a.bus));
    const available=t.buses.filter(b=>b.id!==rule.lost&&!used.has(b.id)&&(!mandatory.has(run.id)||b.accessible))
      .sort((a,b)=>Number(b.electric)-Number(a.electric));
    if(verdict.covered.includes(run.district)&&!mandatory.has(run.id)){
      const skip=visit(i+1,plan);
      if(skip)return skip;
    }
    for(const bus of available){
      const found=visit(i+1,[...plan,{run:run.id,bus:bus.id}]);
      if(found)return found;
    }
    return !verdict.covered.includes(run.district)&&!mandatory.has(run.id)?visit(i+1,plan):null;
  }
  const bid=visit(0,[]);
  return {status:bid?'witness found':nodes>=cap?'search cap reached':'no feasible plan in discrete fixture',nodes,bid};
}

export function runCurriculum(){
  return [0,1,2].map(stage=>{
    const rows=[];
    for(const seed of SEEDS){
      const control=runNetwork(seed,stage,false),upgrade=runNetwork(seed,stage,true), guarded=runNetwork(seed,stage,'guarded');
      const witness=findWitness(control.town,control.rules);
      rows.push({seed,witness,control:brief(control),upgrade:brief(upgrade),guarded:brief(guarded)});
    }
    return {stage,rows};
  });
}
function brief(r){
  return {award:r.award,bidders:r.colonies.map(c=>({name:c.name,bid:c.bid&&{trips:c.bid.trips,access:c.bid.access,carbon:c.bid.carbon,cost:c.bid.cost},
    nodes:c.studiedNodes,compute:c.kernel.metrics.spent,spawned:c.kernel.metrics.spawned}))};
}

if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const [, ,input,stage='2',version='guarded']=process.argv;
  if(input==='holdout'){
    const rows=[103,211,307,401].map(seed=>Object.fromEntries([
      ['seed',seed],
      ...[['narrow',false],['wide',true],['guarded','guarded']].map(([label,v])=>[label,brief(runNetwork(seed,2,v))])
    ]));
    console.log(JSON.stringify(rows,null,2));
  }else{
  if(input&&!['narrow','wide','guarded'].includes(version))throw new RangeError('Unknown atom version');
  console.log(JSON.stringify(input?runNetwork(Number(input),Number(stage),version==='guarded'?'guarded':version==='wide'):runCurriculum(),null,2));
  }
}

