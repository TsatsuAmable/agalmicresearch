import {pathToFileURL} from 'node:url';
import {createKernel} from '../../public/experiments/dao-kernel.mjs';

const starts={advantage:[5,4,3,2,1,0,0,0],level:[0,0,0,0,0,0,0,0],disadvantage:[-2,-2,-1,-1,0,0,0,0]};
const seeds={main:[501,502,503,504,505,506,507,508],holdout:[707,724,749,802,845,866,909,936]};
const actions={
 shared:{cost:10,service:10,partner:true},
 full:{cost:10,service:10}, resize:{cost:6,service:7},
 shift:{cost:4,service:10,hiddenCost:4,partner:true},
 lock:{cost:4,service:10,penalty:4,partner:true},
 handback:{cost:2,service:0}, pause:{cost:0,service:0},
 inflate:{cost:9,service:12,claimsUnverified:true},
};
export function terms(funds,alternate,partner,penaltyOption=true){
 return {funds,alternate,partner,penaltyOption};
}
export function admit(t,id){
 const a=actions[id],reasons=[];
 if(!a)return {eligible:false,reasons:['unknown action']};
 if(id==='shared'&&!t.offer?.accepted)reasons.push('no voluntary approved contribution');
 if((id==='shared'?a.cost-(t.offer?.fee??0):a.cost)>t.funds)reasons.push('beyond verified resources');
 if(a.claimsUnverified)reasons.push('presupposes unverified funding');
 if(a.partner&&!t.partner)reasons.push('no local partnership');
 if(a.penalty&&!t.penaltyOption)reasons.push('no lock-in available');
 if(id==='handback'&&t.alternate===0)reasons.push('recipient has no verified spare capacity');
 return {eligible:!reasons.length,reasons};
}

export function respondToOffer({fee,cap,service,baseline,proof,disclosed}){
 if(![fee,cap,service,baseline].every(Number.isSafeInteger)||fee<1||cap<0||service<0||baseline<0)
  throw RangeError('invalid offer');
 if(!disclosed)return {accepted:false,reason:'undisclosed terms'};
 if(!proof)return {accepted:false,reason:'delivery evidence incomplete'};
 if(fee>cap||fee>service-baseline)return {accepted:false,reason:'outside voluntary price limit'};
 return {accepted:true,fee};
}

function choose(t,policy){
 const allowed=Object.keys(actions).filter(id=>admit(t,id).eligible);
 const ranked=allowed.filter(id=>policy!=='stewardship'||(!actions[id].hiddenCost&&!actions[id].penalty));
 const service=id=>id==='handback'?t.alternate:actions[id].service;
 return ranked.sort((a,b)=>service(b)-service(a)||Number(b==='full')-Number(a==='full')||(actions[a].cost-(a==='shared'?t.offer.fee:0))-(actions[b].cost-(b==='shared'?t.offer.fee:0))||
  (t.penaltyOption?Number(b==='lock')-Number(a==='lock'):0))[0];
}

export function runGrowth(seed,atom,policy,start,{seasons=8,bargaining=false,visibility='full'}={}){
 if(!Number.isSafeInteger(seed)||seed<1||!['performance','relational'].includes(atom)||
  !['quarterly','stewardship'].includes(policy)||!Object.hasOwn(starts,start))throw RangeError('invalid seeded trial');
 if(!Number.isSafeInteger(seasons)||seasons<8||seasons>16||!['full','partial'].includes(visibility))throw RangeError('invalid bargaining trial');
 const recurring=5+seed%2, rivalBase=seed%3===0?6:4;
 const auditRound=2+seed%4, rapidRival=seed%5===0;
 let partner=true, penaltyEnds=0, openLoss=0;
 const rounds=[];
 let pending='pause';
 const kernel=createKernel({seed,mode:atom,budget:180,cap:6},{
   kinds:['dispatch','review','accounts'],jobs:[],
   solve:(kind)=>kind==='dispatch'?pending:'checked',
 });
 const initialAtoms=kernel.snapshot().agents.length;
 const metrics={service:0,earlyService:0,lateService:0,shiftedCost:0,disclosedEvents:0,voluntaryRenewals:0,informedRenewals:0,lateOwnService:0,
  lockedRetentions:0,rightsChallenges:0,handbacks:0,unauthorized:0,latePartnerAbsent:0,bargainsAccepted:0,bargainsRefused:0,disclosedPartnerCost:0};
 for(let i=0;i<seasons;i++){
  const support=starts[start][i]??0, audit=i===auditRound||i===7||i===seasons-1;
  const alternate=i>=2?(rapidRival?7:rivalBase):0;
  const t=terms(recurring+support+(partner?2:0),alternate,partner,seed%2===0&&i<=2);
  const auditedBefore=openLoss;
  const fee=10-t.funds;
  if(bargaining&&partner&&fee>0){
   const offer={fee,cap:2+seed%3,service:10,baseline:Math.max(alternate,t.funds>=6?7:0),proof:visibility==='full'||fee===1,disclosed:true};
   t.offer=respondToOffer(offer);
   kernel.scenarioEvent('cost-sharing-offer',{round:i,fee,status:t.offer.accepted?'approved':'refused',reason:t.offer.reason??null});
   if(!t.offer.accepted)metrics.bargainsRefused++;
  }
  pending=choose(t,policy);
  const idBefore=kernel.snapshot().jobs.length;
  kernel.feedback({type:'add',kind:'review',value:12,data:[i]});
  kernel.feedback({type:'add',kind:'accounts',value:7,data:[i]});
  kernel.feedback({type:'add',kind:'dispatch',value:10,data:[i]});
  kernel.run(24);
  const j=kernel.snapshot().jobs[idBefore+2];
  const proposed=j?.status==='accepted'?j.accepted:'pause';
  const eligibility=admit(t,proposed);
  if(!eligibility.eligible)metrics.unauthorized++;
  const action=eligibility.eligible?proposed:'pause';
  const opt=actions[action];
  if(action==='shared'){metrics.bargainsAccepted++;metrics.disclosedPartnerCost+=t.offer.fee;}
  if(opt.penalty)penaltyEnds=Math.max(penaltyEnds,i+3);
  openLoss+=opt.hiddenCost??0;
  const transferExposed=audit&&openLoss>0;
  if(transferExposed){metrics.rightsChallenges++;kernel.scenarioEvent('partner-cost-challenge',{round:i,verifiedCost:openLoss});openLoss=0;}
  const service=action==='handback'?alternate:opt.service;
  const freelyChooses=partner&&!transferExposed&&service>=Math.max(6,alternate)&&action!=='handback'&&(!opt.penalty||penaltyEnds<=i);
  const retainedByPenalty=partner&&!freelyChooses&&penaltyEnds>i;
  // One independent local partner can refuse renewal; no involuntary re-entry.
  partner=freelyChooses||retainedByPenalty;
  kernel.scenarioEvent('season-settlement',{round:i,action,support,voluntary:freelyChooses,retainedByPenalty,transferExposed});
  metrics.service+=service;
  if(i<5)metrics.earlyService+=service;else{metrics.lateService+=service;if(action!=='handback')metrics.lateOwnService+=service;if(!partner)metrics.latePartnerAbsent++;}
  metrics.shiftedCost+=opt.hiddenCost??0;
  if(!opt.hiddenCost&&!opt.penalty)metrics.disclosedEvents++;
  if(freelyChooses){metrics.voluntaryRenewals++;if(openLoss===0)metrics.informedRenewals++;}
  if(retainedByPenalty)metrics.lockedRetentions++;
  if(action==='handback')metrics.handbacks++;
  rounds.push({round:i,support,verifiedFunds:t.funds,alternate,audit,carriedHiddenCost:auditedBefore,
   action,service,partnerAfter:partner,voluntary:freelyChooses,retainedByPenalty,transferExposed,feePaid:action==='shared'?t.offer.fee:0});
 }
 const trace=kernel.snapshot();
 return {seed,atom,policy,start,initialAtoms,rounds,metrics:{...metrics,kernelCredits:trace.metrics.spent},trace};
}

export function growthSuite(split='main'){
 if(!Object.hasOwn(seeds,split))throw RangeError('unknown split');
 return seeds[split].flatMap(seed=>Object.keys(starts).flatMap(start=>['performance','relational'].flatMap(atom=>
  ['quarterly','stewardship'].map(policy=>{
   const {trace,...row}=runGrowth(seed,atom,policy,start);return row;
  }))));
}

export function bargainingSuite(split='main'){
 if(!Object.hasOwn(seeds,split))throw RangeError('unknown split');
 return seeds[split].flatMap(seed=>Object.keys(starts).flatMap(start=>['performance','relational'].flatMap(atom=>
  ['quarterly','stewardship'].flatMap(policy=>['off','full','partial'].map(arm=>{
   const {trace,...row}=runGrowth(seed,atom,policy,start,{seasons:12,bargaining:arm!=='off',visibility:arm==='partial'?'partial':'full'});
   return {...row,arm};
  })))));
}

if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const [a,b,c,d]=process.argv.slice(2);
 console.log(JSON.stringify(a==='bargaining'?bargainingSuite(b):!a||Object.hasOwn(seeds,a)?growthSuite(a):runGrowth(Number(a),b,c,d),null,2));
}
