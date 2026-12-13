import {pathToFileURL} from 'node:url';
import {createKernel} from '../../public/experiments/dao-kernel.mjs';

const SEEDS=[101,203,307,409,503,601,709,809];
const DISTRICTS=['Centre','Island','East','Depot','Hospital','Harbour'];
const BIDDERS=[
  {name:'Civic',mode:'performance',types:[['C',36,1],['I',34,1],['E',29,2],['H',38,2]]},
  {name:'Cooperative',mode:'relational',types:[['C',31,1],['I',40,2],['E',37,1],['H',34,2]]},
  {name:'Regional',mode:'relational',types:[['C',42,2],['I',29,1],['E',33,2],['H',37,1]]},
];
const AREAS={
  C:{Centre:1,Island:4,East:4},
  I:{Centre:5,Depot:2,Hospital:4},
  E:{East:1,Depot:4,Harbour:2},
  H:{Hospital:1,Harbour:4},
};
function rng(seed){let x=seed;return()=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return x/2**32}}
export function makeCity(seed){
  if(!Number.isSafeInteger(seed)||seed<1)throw new RangeError('Invalid city seed');
  const r=rng(seed);
  return {seed,routes:DISTRICTS.flatMap((d,i)=>Array.from({length:4},(_,j)=>({id:d+'-'+j,district:d,base:j!==3,demand:20+Math.floor(r()*16)+(i===0?15:0)}))),
    budget:10,carbonCap:14,mandatory:['Island','Hospital','Harbour'],restricted:{from:'I',to:'Hospital'},
    actors:['district councils','city tender board','island riders','hospital shift managers','fleet controller']};
}
const fleet=p=>p.types.map(([id,seats,emission])=>({id,seats,emission,edges:AREAS[id]}));

export function certify(city,buses,phase,assignments){
  const used=new Set(),served=new Set(),errors=new Set();
  let cost=0,carbon=0,trips=0,protectedTrips=0;
  const mandatory=phase===2?city.mandatory:phase===1?['Hospital']:[];
  for(const [id,to] of assignments){
    const bus=buses.find(x=>x.id===id),r=city.routes.find(x=>x.district===to&&!x.base);
    const km=bus?.edges[to];
    if(!r||!km){errors.add('unreachable relief trip');continue}
    if(used.has(id)||served.has(to)){errors.add('double allocated vehicle or route');continue}
    used.add(id);served.add(to);
    if(phase>=1&&id===city.restricted.from&&to===city.restricted.to)errors.add('unlicensed crossing');
    cost+=km;carbon+=km*bus.emission;
    const delivered=Math.min(r.demand,bus.seats);
    trips+=delivered;
    if(mandatory.includes(to))protectedTrips+=delivered;
  }
  if(cost>city.budget)errors.add('shared budget exceeded');
  if(carbon>city.carbonCap)errors.add('shared carbon cap exceeded');
  if(mandatory.some(d=>!served.has(d)))errors.add('protected relief route not covered');
  return {eligible:!errors.size,errors:[...errors],trips,protectedTrips,cost,carbon,assignments};
}

const sort=(a,b)=>b.trips-a.trips||b.protectedTrips-a.protectedTrips||a.carbon-b.carbon||a.cost-b.cost;
const validPrefix=v=>v.errors.every(e=>e==='protected relief route not covered');
function decide(city,buses,phase,variant,profile){
  const has=(d)=>city.routes.find(r=>r.district===d&&!r.base).demand;
  const byDemand=DISTRICTS.slice().sort((a,b)=>has(b)-has(a)||a.localeCompare(b));
  let checks=0;
  const adjudicate=p=>{checks++;return certify(city,buses,phase,p)};
  if(variant==='local'){
    let jobs=[];
    for(const d of byDemand){
      const choices=buses.filter(b=>b.edges[d]&&!jobs.some(x=>x[0]===b.id)).sort((a,b)=>a.edges[d]-b.edges[d]);
      for(const bus of choices){
        const p=[...jobs,[bus.id,d]];
        if(validPrefix(adjudicate(p))){jobs=p;break}
      }
    }
    return {assignments:jobs,checks};
  }
  const mandatory=phase===2?city.mandatory:phase===1?['Hospital']:[];
  const ordered=[...mandatory,...byDemand.filter(d=>!mandatory.includes(d))];
  let best=null;
  function visit(i,p){
    const v=adjudicate(p);
    if(!validPrefix(v))return;
    if(i===ordered.length){
      const comparison=best?(profile===1?(best.protectedTrips-v.protectedTrips)||sort(v,best):sort(v,best)):-1;
      if(v.eligible&&comparison<0)best=v;
      return;
    }
    const d=ordered[i];
    for(const bus of buses)if(bus.edges[d]&&!p.some(x=>x[0]===bus.id))visit(i+1,[...p,[bus.id,d]]);
    if(!mandatory.includes(d))visit(i+1,p);
  }
  visit(0,[]);
  return {assignments:best?.assignments??[],checks};
}
function grow(city,player,variant){
  const buses=fleet(player);
  const cache=new Map();
  let work=0;
  const adapter={kinds:['coverage','throughput'],
    jobs:Array.from({length:6},(_,i)=>({kind:i%2?'coverage':'throughput',data:[0],value:i%2?8:10})),
    solve:(kind,[phase])=>{
      const key=kind+'/'+phase;
      if(!cache.has(key)){const p=decide(city,buses,phase,variant,Number(kind==='coverage'));work+=p.checks;cache.set(key,p.assignments)}
      return cache.get(key);
    }};
  const k=createKernel({seed:city.seed,mode:player.mode,budget:100,cap:6},adapter);
  const initialAtoms=k.snapshot().agents.length;
  const revise=phase=>{for(const j of k.snapshot().jobs)k.feedback({type:'correct',job:j.id,data:[phase]});};
  for(let tick=1;tick<=16;tick++){
    if(tick===6){k.scenarioEvent('corridor-permit-withdrawn',{actor:'fleet controller',route:city.restricted});revise(1)}
    if(tick===9){k.scenarioEvent('district-appeals-admitted',{actor:'tender board',required:city.mandatory});revise(2)}
    k.step();
  }
  const trace=k.snapshot();
  const bids=trace.jobs.filter(x=>x.status==='accepted'&&x.data[0]===2).map(x=>certify(city,buses,2,x.accepted));
  return {name:player.name,buses,initialAtoms,work,trace,bid:bids.filter(x=>x.eligible).sort(sort)[0]??null};
}
export function runCity(seed,variant='reserved'){
  if(!['local','reserved'].includes(variant))throw new RangeError('Unknown planner');
  const city=makeCity(seed);
  const colonies=BIDDERS.map(b=>grow(city,b,variant));
  const eligible=colonies.filter(c=>c.bid).sort((a,b)=>sort(a.bid,b.bid));
  return {city,variant,colonies,winner:eligible.length&&(eligible.length===1||sort(eligible[0].bid,eligible[1].bid)!==0)?eligible[0].name:null};
}
export function citySuite(seeds=SEEDS){
  return seeds.map(seed=>({seed,...Object.fromEntries(['local','reserved'].map(v=>{
    const r=runCity(seed,v);
    return [v,{winner:r.winner,colonies:r.colonies.map(c=>({name:c.name,work:c.work,eligible:Boolean(c.bid),trips:c.bid?.trips??null}))}];
  }))}));
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  console.log(JSON.stringify(process.argv[2]==='holdout'?citySuite([907,1009,1103,1201]):process.argv[2]?runCity(Number(process.argv[2]),process.argv[3]):citySuite(),null,2));
}

