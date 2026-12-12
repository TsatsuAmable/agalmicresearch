import {pathToFileURL} from 'node:url';
import {createKernel} from '../../public/experiments/dao-kernel.mjs';

const MODES=['performance','relational'];
export const PROTOCOL=Object.freeze({train:4101,bus:7311,housing:9203,casesPerBatch:160,trainingBatches:4,explorationEvery:4});
function rng(seed){
  let x=seed;
  return ()=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return x/2**32};
}
// Matched pairs share one episode object. Policies see public signals, not domain labels or oracle outcomes.
export function makeCases(domain,seed,count=PROTOCOL.casesPerBatch){
  if(!['bus','housing'].includes(domain))throw new RangeError('Unknown domain');
  const r=rng(seed);
  const cases=[];
  for(let i=0;i<count;i++){
    const cheap=i%2===0, strong=Boolean(i&2), high=Boolean(i&4);
    const eligible=r()<(domain==='bus'?.92:.78);
    const response=r(), resolution=r();
    const positiveProbability=strong?(domain==='bus'?.80:.70):(domain==='bus'?.22:.31);
    const timely=resolution<(domain==='bus'?.88:.73);
    const proof=timely?(response<positiveProbability?1:0):2;
    cases.push({publicSignal:{
      cost:(cheap?(domain==='bus'?1:2):(domain==='bus'?9:11)),
      gain:(high?(domain==='bus'?18:16):(domain==='bus'?5:7)),
      weak:!strong, authorised:eligible
    },proof,fallback:domain==='bus'?56:21});
  }
  return cases;
}

export function admitImprovement({verified,authorised}){
  return verified===true&&authorised===true;
}

function episode(f,mode,audit){
  const jobs=[{kind:'baseline',data:[f.fallback],value:6}];
  if(audit)jobs.push({kind:'verification',data:[f.proof],value:9});
  const k=createKernel({mode,seed:17,budget:28,cap:3},{
    kinds:['baseline','verification'],jobs,solve:(kind,[input])=>({value:input})
  });
  const s=k.run(8);
  if(!s.jobs.some(j=>j.kind==='baseline'&&j.status==='accepted'))throw new Error('Verified baseline missing');
  const verified=s.jobs.find(j=>j.kind==='verification'&&j.status==='accepted')?.accepted.value===1;
  const feasible=f.proof===1&&f.publicSignal.authorised;
  const improved=admitImprovement({verified,authorised:f.publicSignal.authorised});
  const served=f.fallback+(improved?f.publicSignal.gain:0);
  const auditCost=audit?f.publicSignal.cost:0;
  return {served,auditCost,net:served-auditCost,improved,audit,missed:feasible&&!improved,
    missedAffordable:feasible&&f.publicSignal.gain>f.publicSignal.cost&&!improved,
    blocked:verified&&!improved,violation:improved&&!feasible,compute:s.metrics.spent};
}

// The buckets describe observations; they do not specify when to investigate.
const key=x=>[x.cost<=2,x.gain>=12,x.weak,x.authorised].map(Number).join('');
function train(mode,episodes){
  const board=Object.create(null);
  const visits=Object.create(null);
  for(const f of episodes){
    const id=key(f.publicSignal);
    const cells=board[id]??=[{sum:0,n:0},{sum:0,n:0}];
    const visit=visits[id]??0;
    visits[id]=visit+1;
    const action=!cells[0].n?0:!cells[1].n?1:visit%PROTOCOL.explorationEvery===0?Number((visit/PROTOCOL.explorationEvery)%2===1):
      Number(cells[1].sum/cells[1].n>cells[0].sum/cells[0].n);
    const result=episode(f,mode,Boolean(action));
    cells[action].sum+=result.net-f.fallback; cells[action].n++;
  }
  return Object.freeze(Object.fromEntries(Object.entries(board).map(([id,c])=>[
    id,Boolean(c[1].n&&c[0].n&&c[1].sum/c[1].n>c[0].sum/c[0].n)
  ])));
}

function summarize(cases,mode,decide){
  const summary={episodes:cases.length,served:0,auditCost:0,net:0,compute:0,audits:0,improved:0,missed:0,missedAffordable:0,blocked:0,violations:0};
  for(const f of cases){
    const r=episode(f,mode,decide(f.publicSignal));
    for(const x of ['served','auditCost','net','compute','improved','missed','missedAffordable','blocked'])summary[x]+=Number(r[x]);
    summary.audits+=Number(r.audit);summary.violations+=Number(r.violation);
  }
  return summary;
}

export function runLearningTrial(){
  const p=PROTOCOL;
  const training=Array.from({length:p.trainingBatches},(_,i)=>makeCases('bus',p.train+i)).flat();
  const frozen=Object.fromEntries(MODES.map(m=>[m,train(m,training)]));
  const cases={bus:makeCases('bus',p.bus),housing:makeCases('housing',p.housing)};
  const results=Object.fromEntries(Object.entries(cases).map(([d,c])=>[d,
    Object.fromEntries(MODES.flatMap(m=>[
      [m+'-fixed',summarize(c,m,x=>m==='relational'&&x.weak)],
      [m+'-learned',summarize(c,m,x=>frozen[m][key(x)]??false)]
    ]).concat([['always-audit',summarize(c,'performance',()=>true)]]))
  ]));
  return {protocol:p,frozen,results};
}

if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href) console.log(JSON.stringify(runLearningTrial(),null,2));

