import assert from 'node:assert/strict';
import test from 'node:test';
import {makeNation,rules,judgeNational,diagnoseNation,runNation,nationSuite} from './national-coordination.mjs';

test('national awards cannot override regional consent or retained-service floors',()=>{
 const f=makeNation(403),r=rules(f,2);
 assert.ok(judgeNational(f,r,[0,0,0,0,0,0,0,0,1]).errors.includes('unratified or closed link'));
 assert.ok(judgeNational(f,r,[2,1,0,0,0,0,0,0,0]).errors.includes('regional retained-service floor breached'));
 assert.equal(judgeNational(f,r,[0]).eligible,false);
});
test('fresh atoms preserve changing mandates, and feasible fallback matches reference',()=>{
 const x=runNation(100);
 assert.deepEqual(x,runNation(100));
 assert.equal(x.initialAtoms,1);
 assert.ok(x.trace.metrics.spawned>0);
 assert.ok(x.trace.ledger.some(e=>e.type==='regional-corridor-hold'));
 assert.ok(x.trace.ledger.some(e=>e.type==='national-floor-adopted'));
 assert.equal(x.reference.status,'witness');
 assert.ok(x.bid?.eligible);
 assert.equal(x.bid.trips,x.reference.best.trips);
 assert.equal(runNation(100,'throughput').bid,null);
});
test('budget, emissions and regional consent amendments remain recommendations, never releases',()=>{
 for(const [seed,amendment] of [[209,'budget amendment'],[310,'emissions amendment'],[403,'regional consent amendment']]){
  const f=makeNation(seed),d=diagnoseNation(f,rules(f,2));
  assert.equal(d.status,'infeasible in discrete model');
  assert.deepEqual(d.allowedAlternatives,[amendment]);
  assert.equal(runNation(seed).bid,null);
 }
});
test('matched seeds preserve true infeasibility instead of declaring a higher-score exception',()=>{
 for(const seeds of [undefined,[908,1009,1102,1203,1300,1409,1510,1603]]){
  const cases=nationSuite(seeds);
  assert.equal(cases.length,8);
  assert.equal(cases.filter(x=>x.reserve.bid).length,2);
  assert.equal(cases.filter(x=>x.throughput.bid).length,0);
  assert.ok(cases.every(x=>(x.reference.status==='witness')===Boolean(x.reserve.bid)));
 }
});
