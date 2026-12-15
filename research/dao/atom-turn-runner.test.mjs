import test from "node:test";
import assert from "node:assert/strict";
import { runBatch, makeCodexDecider, makeOllamaDecider } from "./atom-turn-runner.mjs";
const reply = (action) => ({action, reason:"synthetic test", adapter:"test", model:"fixture"});
const planned = () => [
  {id:"opening",cost:1,deadline:2,hidden:"A",visible:[{person:"B",quality:"stale"}],first:"A"},
  {id:"closing",cost:2,deadline:1,hidden:"A",visible:[{person:"A",quality:"current"}],first:"A"}
];
const fake = async ({caseId, request}) => reply(caseId==="opening"&&!request.tick?"CHECK":"RESERVE_B");
test("earns new evidence, drives multiple turns, contrasts memory without exposing scores",async()=>{
  const calls=[];
  const out=await runBatch({fixtures:planned(),repeat:2,lesson:"prior lesson",decide:async x=>{calls.push(x);return fake(x);}});
  assert.equal(calls.length,12);
  assert.equal(out.runs.length,8);
  assert.equal(out.runs.reduce((n,r)=>n+r.peopleServed,0),16);
  assert.deepEqual([...new Set(calls.map(x=>x.sessionId))].length,8);
  assert.equal(calls.find(x=>x.request.tick===1).request.evidence.at(-1).person,"A");
  for (const x of calls.filter(c=>!c.request.tick&&c.caseId==="opening")){
    assert.ok(!JSON.stringify(x.request).includes('"hidden"'));
    assert.equal(x.request.evidence.some(e=>e.quality==="current"),false);
  }
  assert.ok(calls.some(x=>x.request.note==="prior lesson"));
  assert.ok(calls.some(x=>!x.request.note));
});
test("checking past a cutoff is not silently converted to a reservation",async()=>{
  const out=await runBatch({fixtures:[planned()[1]],decide:async()=>reply("CHECK")});
  assert.equal(out.runs[0].status,"expired");assert.equal(out.runs[0].peopleServed,1);
  assert.equal(out.runs[0].turns.length,1);assert.equal(out.runs[0].turns[0].tickAfter,2);
});
test("unsupported action or provider failure stays incomplete with no invented fallback",async()=>{
  for(const decide of [async()=>reply("SEND_KEYS"),async()=>{throw Error("API failure");}]){
    const out=await runBatch({fixtures:[planned()[0]],decide});
    assert.equal(out.runs[0].status,"incomplete");assert.equal(out.runs[0].peopleServed,null);
  }
});
test("replacement cannot serve same household twice",async()=>{
  const out=await runBatch({fixtures:[planned()[0]],decide:async()=>reply("RESERVE_A")});
  assert.equal(out.runs[0].peopleServed,1);
  assert.deepEqual(out.runs[0].receipts.map(x=>x.person),["A"]);
});
test("malformed fixture or oversized round count fails before a provider call",async()=>{
  let calls=0;const decide=async()=>{calls++;return reply("ABSTAIN");};
  await assert.rejects(runBatch({fixtures:[{...planned()[0],hidden:"C"}],decide}),/fixture/i);
  await assert.rejects(runBatch({fixtures:planned(),repeat:99,decide}),/repeat/i);
  assert.equal(calls,0);
});
test("Codex adapter is ephemeral, no shell, API config or MCP and rejects attempted tools",async()=>{
  let args;
  const stub=async s=>{
    args=s.args;
    return [{type:"thread.started",thread_id:"fixture-session"},{type:"item.completed",item:{type:"agent_message",text:'{"action":"RESERVE_B","reason":"coverage"}'}},{type:"turn.completed"}];
  };
  const a=makeCodexDecider({model:"test-version",execute:stub});
  const ans=await a({request:{allowed:["RESERVE_B"]}});assert.equal(ans.action,"RESERVE_B");
  assert.equal(ans.providerSessionId,"fixture-session");
  assert.ok(args.includes("--ephemeral")&&args.includes("--ignore-user-config")&&args.includes("shell_tool")&&args.includes("mcp_servers={}"));
  assert.ok(!args.includes("--trust"));
  const b=makeCodexDecider({model:"test-version",execute:async()=>[{type:"item.started",item:{type:"command_execution"}}]});
  await assert.rejects(b({request:{}}),/tool/i);
});
test("Ollama adapter uses local only, no tool calls, no request redirects",async()=>{
  let request;
  const a=makeOllamaDecider({model:"local-fixture",fetchImpl:async(url,opt)=>{
    request={url,opt};return {ok:true,json:async()=>({model:"local-fixture",message:{content:'{"action":"CHECK","reason":"freshness"}'}})};
  }});
  const ans=await a({request:{allowed:["CHECK"]}});assert.equal(ans.action,"CHECK");
  assert.equal(request.url,"http://127.0.0.1:11434/api/chat");assert.equal(request.opt.redirect,"error");
  assert.equal(JSON.parse(request.opt.body).tools,undefined);
  const b=makeOllamaDecider({model:"local-fixture",fetchImpl:async()=>({ok:true,json:async()=>({message:{tool_calls:[{}]}})})});
  await assert.rejects(b({request:{}}),/tool/i);
});