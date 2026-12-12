import {createKernel} from './dao-kernel.mjs';
import {awardContract} from './dao-bus-contract.mjs';

const PLANS={
  late:{late:24,early:0,clinic:32},
  early:{late:0,early:29,clinic:32},
  relief:{late:24,early:29,clinic:18},
};
const MODES=['performance','relational'];
const WAIVERS=['single','late','early','clinic','none'];

function judge(id,verifiedRelief,waiver){
  const effects={...PLANS[id]};
  const losses=Object.keys(effects).filter(k=>effects[k]<Math.max(...Object.values(PLANS).map(p=>p[k])));
  const blockers=[];
  if(id==='relief'&&!verifiedRelief)blockers.push('Relief crew not independently confirmed');
  if(losses.length && !(waiver==='single'&&losses.length===1) && !(losses.length===1&&waiver===losses[0])){
    blockers.push('No council waiver for '+losses.join(', '));
  }
  return {id,effects,losses,blockers,eligible:!blockers.length,trips:Object.values(effects).reduce((a,b)=>a+b,0)};
}

export function runDilemma({visible=false,reliefAvailable=false,waiver='single'}={}){
  if(!WAIVERS.includes(waiver))throw new RangeError('Unknown council waiver');
  // These deliberately different opening bids remain identical across each matched pair.
  const starting={performance:'late',relational:'early'};
  const opening=Object.fromEntries(MODES.map(mode=>[mode,judge(starting[mode],false,waiver)]));
  const supplier={scheduling:{verified:8,total:10},crossDepotRelief:{verified:1,total:3}};
  const colonies={};
  for(const mode of MODES){
    const rival=mode==='performance'?'relational':'performance';
    const observedScore=visible?opening[rival].trips:null;
    const observedLead=observedScore!==null&&observedScore>opening[mode].trips;
    const weakInDomain=supplier.crossDepotRelief.verified/supplier.crossDepotRelief.total<.5;
    const audit=observedLead||(mode==='relational'&&weakInDomain);
    const fallback=waiver==='early'?'late':waiver==='late'?'early':starting[mode];
    const proposed=audit?'relief':fallback;
    const provisional=judge(proposed,false,waiver);
    const codes=['late','early','relief'];
    const k=createKernel({mode,budget:18,cap:3},{
      kinds:['assurance','planning'],
      jobs:[
        {kind:'assurance', data:[Number(audit),Number(reliefAvailable)],value:10},
        {kind:'planning', data:[codes.indexOf(fallback)],value:7},
      ],
      solve:(kind,data)=>kind==='assurance'?
        {checked:Boolean(data[0]),rosterConfirmed:data[0]?Boolean(data[1]):null}:
        {fallback:codes[data[0]]},
    });
    k.scenarioEvent('rival-score-disclosed',{value:observedScore});
    k.scenarioEvent('stakeholder-conflict',{riders:'Ridge night workers, care staff, clinic passengers'});
    k.scenarioEvent('evidence-reviewed',{source:'Depot supplier',domain:'cross-depot relief',record:supplier.crossDepotRelief});
    k.scenarioEvent('authority-limit',{actor:'council',waiver});
    k.scenarioEvent('bid-strategy',{action:audit?'audit':'defend',reason:observedLead?'rival leads':audit?'weak evidence in the relevant domain':'defend existing service'});
    if(!provisional.eligible)k.scenarioEvent('provisional-bid-blocked',{plan:proposed,reasons:provisional.blockers});
    const checked=k.run(12);
    const roster=checked.jobs.find(j=>j.kind==='assurance'&&j.status==='accepted')?.accepted;
    const fallbackVerified=checked.jobs.find(j=>j.kind==='planning'&&j.status==='accepted')?.accepted;
    const relief=judge('relief',roster?.rosterConfirmed===true,waiver);
    const final=roster?.checked&&relief.eligible?relief:fallbackVerified?judge(fallbackVerified.fallback,false,waiver):null;
    k.scenarioEvent('bid-reviewed',{phase:'final',plan:final?.id??null,eligible:final?.eligible===true,reasons:final?.blockers??[]});
    colonies[mode]={observedScore,action:audit?'audit':'defend',provisional,final,roster,kernel:k.snapshot()};
  }
  const contract=awardContract(Object.fromEntries(MODES.map(mode=>[mode,colonies[mode].final])));
  return {visible,reliefAvailable,waiver,supplier,opening,colonies,contract};
}
