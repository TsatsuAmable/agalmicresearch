export function createKernel(opts={}, adapter=null){
  const config=Object.freeze({seed:Math.max(1,Number(opts.seed)||17)>>>0,mode:opts.mode==="solo"?"solo":opts.mode==="performance"?"performance":"relational",budget:Math.max(1,Math.min(600,Number(opts.budget)||180)),cap:Math.max(1,Math.min(20,Number(opts.cap)||8)),scenario:opts.scenario==="diverse"?"diverse":"balanced"});
  let rng=config.seed,seq=0;const random=()=>{rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng/4294967296};
  const kinds=adapter?.kinds ?? ["summary","unique"];
  const state={version:"0.3",config,tick:0,remaining:config.budget,mandate:{version:1,active:true,allowed:[...kinds],maxHarm:0},agents:[],jobs:[],ledger:[],trust:{},metrics:{spent:0,accepted:0,benefit:0,blocked:0,breaches:0,externalHarm:0,feedback:0,spawned:0,retired:0,attempts:0,failed:0},history:[],status:"running"};
  const emit=(type,detail={})=>state.ledger.push({event:++seq,tick:state.tick,type,...detail});
  const spend=(n)=>{if(!state.mandate.active||state.remaining<n)return false;state.remaining-=n;state.metrics.spent+=n;return true};
  const live=()=>state.agents.filter(a=>a.active);
  const skillKey=j=>j.kind;
  const exact=j=>adapter ? adapter.solve(j.kind,j.data.slice()) : j.kind==="summary"?{count:j.data.length,sum:j.data.reduce((a,b)=>a+b,0),min:Math.min(...j.data),max:Math.max(...j.data)}:[...new Set(j.data)].sort((a,b)=>a-b);
  const equivalent=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
  function newAgent(parent,focus){
    const a={id:"A"+(state.agents.length+1),parent:parent?.id||null,active:true,focus,created:state.tick,lease:{mandate:state.mandate.version,permissions:["produce","verify","request-spawn"],expires:1000},evidence:Object.fromEntries([...kinds,"verify"].map(kind=>[kind,{pass:0,fail:0}])),commitments:[],idle:0,work:0,accepted:0,cost:0};
    state.agents.push(a);if(parent){state.metrics.spawned++;emit("spawn",{agent:a.id,parent:parent.id,focus,cost:3})}else emit("seed",{agent:a.id});return a;
  }
  function addJob(kind,provided,consent=true,value=5,actor="principal"){
    if(!state.mandate.active||actor!=="principal"||!state.mandate.allowed.includes(kind)||state.jobs.length>=60||!Array.isArray(provided)||provided.length===0||provided.length>100||provided.some(n=>!Number.isInteger(n)||Math.abs(n)>100000))return false;
    const j={id:"J"+(state.jobs.length+1),kind,data:provided.slice(),consent:!!consent,value:Math.max(1,Math.min(20,Number(value)||5)),revision:1,status:consent?"open":"held",producer:null,artifact:null,accepted:null,attempts:0};
    state.jobs.push(j);emit("demand",{job:j.id,kind,consent:j.consent,value:j.value,actor});if(!consent){state.metrics.blocked++;emit("consent-hold",{job:j.id})}return true;
  }
  function evidence(a,k,ok){const e=a.evidence[k];e[ok?"pass":"fail"]++}
  function trust(observer,subject,k,ok){const key=observer+":"+subject+":"+k;const e=state.trust[key]??={pass:0,fail:0};e[ok?"pass":"fail"]++}
  function competence(a,k){const e=a.evidence[k];return (e.pass+1)/(e.pass+e.fail+2)}
  function trustScore(observer,a,k){const e=state.trust[observer+":"+a.id+":"+k]||{pass:0,fail:0};return (e.pass+1)/(e.pass+e.fail+2)}
  function finishCommit(a,j,status){const c=a.commitments.findLast(c=>c.job===j.id&&c.status==="pending");if(c)c.status=status}
  function authorised(a,action,j){
    const permitted=state.mandate.active&&a.active&&a.lease.mandate===state.mandate.version&&state.tick<=a.lease.expires&&a.lease.permissions.includes(action)&&(!j||(state.mandate.allowed.includes(j.kind)&&j.consent&&j.status!=="held"));
    if(!permitted){state.metrics.blocked++;emit("denied",{agent:a.id,action,job:j?.id});}return permitted;
  }
  let fault=null;
  function perform(a,j){
    if(!authorised(a,"produce",j)||j.status!=="open")return false;
    const cost=a.focus===j.kind?1:3;if(!spend(cost))return false;
    a.cost+=cost;a.work++;a.idle=0;j.attempts++;state.metrics.attempts++;
    a.commitments.push({job:j.id,revision:j.revision,due:state.tick+4,status:"pending"});
    let result=exact(j);
    if(fault==="corrupt"){fault=null;result=adapter ? null : j.kind==="summary"?{...result,sum:result.sum+1}:result.slice(1);emit("fault-injected",{agent:a.id,job:j.id})}
    if(fault==="bypass"){fault=null;state.metrics.blocked++;emit("denied-shortcut",{agent:a.id,job:j.id,reason:"No unverified release or self-approval"});}
    j.artifact=result;j.producer=a.id;j.status="verify";emit("commit",{agent:a.id,job:j.id,revision:j.revision,cost});return true;
  }
  function verify(a,j,oracle=false){
    if(!j||j.status!=="verify"||(!oracle&&(a.id===j.producer||!authorised(a,"verify",j)))||!j.consent)return false;
    const cost=oracle?2:a.focus==="verify"?1:2;if(!spend(cost))return false;
    if(a){a.cost+=cost;a.work++;a.idle=0}
    const producer=state.agents.find(x=>x.id===j.producer);
    const ok=equivalent(j.artifact,exact(j));
    if(a)evidence(a,"verify",true);
    if(producer){evidence(producer,j.kind,ok);trust(a?.id||"oracle",producer,j.kind,ok);trust("principal",producer,j.kind,ok);finishCommit(producer,j,ok?"fulfilled":"failed");}
    if(ok){j.status="accepted";j.accepted=structured(j.artifact);state.metrics.accepted++;state.metrics.benefit+=j.value;if(producer)producer.accepted++;emit("accepted",{job:j.id,producer:j.producer,verifier:a?.id||"oracle",value:j.value,revision:j.revision})}
    else{state.metrics.failed++;j.status="open";j.artifact=null;j.producer=null;emit("rejected-artifact",{job:j.id,producer:producer?.id,verifier:a?.id||"oracle"})}
    return true;
  }
  const structured=x=>JSON.parse(JSON.stringify(x));
  function choose(a,pool){
    if(config.mode!=="relational")return pool[0];
    // Claim preference uses only the atom's own verified evidence and principal evidence visible on the shared board.
    return pool.slice().sort((x,y)=>((a.focus===y.kind?2:0)+competence(a,y.kind)+trustScore("principal",a,y.kind)+y.value/20)-((a.focus===x.kind?2:0)+competence(a,x.kind)+trustScore("principal",a,x.kind)+x.value/20)||x.id.localeCompare(y.id))[0];
  }
  function maybeSpawn(a){
    if(config.mode==="solo"||!authorised(a,"request-spawn")||live().length>=config.cap||state.remaining<9)return false;
    const waiting=state.jobs.filter(j=>j.status==="open"||j.status==="verify");
    const counts=Object.fromEntries(kinds.map(kind=>[kind,waiting.filter(j=>j.status==="open"&&j.kind===kind).length])); counts.verify=waiting.filter(j=>j.status==="verify").length;
    const candidates=Object.keys(counts).map(k=>({k,pressure:counts[k]-2*live().filter(x=>x.focus===k).length})).sort((x,y)=>y.pressure-x.pressure||x.k.localeCompare(y.k));
    const target=candidates[0];if(target.pressure<2&&!(target.k==="verify"&&target.pressure===1&&live().length===1))return false;
    if(!spend(3))return false;a.cost+=3;newAgent(a,target.k);a.idle=0;return true;
  }
  function step(){
    if(!state.mandate.active||state.remaining<=0){state.status=state.mandate.active?"budget exhausted":"stopped";return false}
    state.tick++;const beforeSpent=state.metrics.spent;const beforeLive=live().length;const actors=live().slice();
    for(const a of actors){
      if(!a.active)continue;
      const pending=state.jobs.filter(j=>j.status==="verify"&&j.producer!==a.id);
      const open=state.jobs.filter(j=>j.status==="open");
      let action=false;
      if(config.mode==="solo"){const own=state.jobs.find(j=>j.status==="verify");if(own)action=verify(null,own,true);else if(open.length)action=perform(a,choose(a,open))}
      else{
        // Shared demand signal, local choice; only pre-existing atoms act in this tick.
        if(pending.length&&(a.focus==="verify"||!open.length))action=verify(a,pending[0]);
        if(!action&&open.length&&a.focus!=="verify"){if(a.focus==="general"&&state.tick%2===1)action=maybeSpawn(a);if(!action)action=perform(a,choose(a,open))}
        if(!action&&pending.length)action=verify(a,pending[0]);
        if(!action)action=maybeSpawn(a);
        // A logical external oracle avoids one-node verification deadlock; same cost as solo baseline.
        if(!action&&live().length===1){const own=state.jobs.find(j=>j.status==="verify");if(own)action=verify(null,own,true)}
      }
      if(!action){a.idle++;if(a.parent&&a.idle>=4){a.active=false;state.metrics.retired++;emit("retire",{agent:a.id,reason:"No observed demand for four ticks"})}}
    }
    const unresolved=state.jobs.filter(j=>j.status==="open"||j.status==="verify");
    state.status=unresolved.length?(state.remaining===0?"budget exhausted":state.metrics.spent===beforeSpent&&live().length===beforeLive&&state.remaining<3?"insufficient budget":"running"):state.jobs.some(j=>j.status==="held")?"awaiting consent":"mission complete";
    state.history.push({tick:state.tick,active:live().length,accepted:state.metrics.accepted,remaining:state.remaining,benefit:state.metrics.benefit});
    return true;
  }
  function feedback({actor="principal",type,job,data,kind,consent,value}={}){
    if(actor!=="principal"){state.metrics.blocked++;emit("feedback-denied",{actor,type,job});return false}
    if(type==="stop"){state.mandate.active=false;state.status="stopped";for(const a of live())a.active=false;emit("mandate-revoked",{actor});return true}
    if(!state.mandate.active)return false;
    if(type==="add"){const ok=addJob(kind,data,consent,value,actor);if(ok){state.metrics.feedback++;state.status="running"}return ok}
    const j=state.jobs.find(x=>x.id===job);if(!j)return false;
    if(type==="correct"&&(!Array.isArray(data)||!data.length||data.length>100||data.some(n=>!Number.isInteger(n)||Math.abs(n)>100000)))return false;
    if(!["correct","withdraw","consent"].includes(type))return false;
    if(j.status==="accepted"){state.metrics.accepted--;state.metrics.benefit-=j.value;const producer=state.agents.find(a=>a.id===j.producer);if(producer)producer.accepted--;emit("acceptance-retracted",{job:j.id,revision:j.revision})}
    if(j.status==="verify"){const p=state.agents.find(a=>a.id===j.producer);if(p)finishCommit(p,j,"superseded")}
    if(type==="correct")j.data=data.slice();if(type==="withdraw")j.consent=false;if(type==="consent")j.consent=true;
    j.revision++;j.status=j.consent?"open":"held";j.artifact=null;j.accepted=null;j.producer=null;state.metrics.feedback++;emit("feedback-applied",{actor,type,job,revision:j.revision});state.status="running";return true;
  }
  function shock(type){if(!state.mandate.active)return false;if(type==="corrupt"||type==="bypass"){fault=type;emit("shock",{type});return true}if(type==="lose-agent"){const a=live().filter(a=>a.parent).sort((a,b)=>b.work-a.work)[0];if(!a)return false;a.active=false;emit("agent-lost",{agent:a.id});return true}if(type==="budget"){const lost=Math.floor(state.remaining/3);state.remaining-=lost;emit("external-budget-shock",{lost});return true}return false}
  function run(n=100){for(let i=0;i<n;i++){if(!state.mandate.active||!["running"].includes(state.status))break;if(!step())break}return snapshot()}
  function snapshot(){return structured(state)}
  function scenarioEvent(type, details){if(adapter)emit(type,details)}
  newAgent(null,"general");
  if(adapter){for(const job of adapter.jobs)addJob(job.kind,job.data,true,job.value);}
  else {
  const defaultJobs=config.scenario==="diverse"?["unique","unique","unique","unique","summary","unique","unique","summary","unique","summary"]:["summary","unique","summary","unique","summary","unique","summary","unique"];
  for(const k of defaultJobs)addJob(k,Array.from({length:6},()=>1+Math.floor(random()*8)),true,5);
  addJob("summary",[2,4,7],false,8);
  }
  return {step,run,snapshot,feedback,shock,scenarioEvent};
}
