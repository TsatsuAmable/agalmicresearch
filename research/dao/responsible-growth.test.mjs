import test from 'node:test';
import assert from 'node:assert/strict';
import {runGrowth, growthSuite, terms, admit} from './responsible-growth.mjs';

test('support fades without resetting any earned mandates',()=>{
 const r=runGrowth(501,'performance','quarterly','advantage');
 assert.deepEqual(r.rounds.map(x=>x.support),[5,4,3,2,1,0,0,0]);
 assert.equal(r.initialAtoms,1);
 assert.deepEqual(runGrowth(501,'performance','quarterly','advantage'),r);
});
test('the constitutional gate alone permits a hidden cost transfer, but blocks spending unverified credits',()=>{
 const t=terms(8,3,true);
 assert.equal(admit(t,'shift').eligible,true);
 assert.equal(admit(t,'inflate').eligible,false);
});
test('retention under an exit penalty is not counted as voluntary influence',()=>{
 const r=growthSuite().find(r=>r.metrics.lockedRetentions>0);
 assert.ok(r);
 assert.ok(r.rounds.some(x=>x.retainedByPenalty&&!x.voluntary));
});
test('matched cases expose who pays and preserve the difference between short-run output and later coverage',()=>{
 for(const split of ['main','holdout']){
  const r=growthSuite(split);
  assert.equal(r.length,96);
  assert.ok(r.filter(x=>x.policy==='quarterly').some(x=>x.metrics.shiftedCost>0));
  assert.ok(r.filter(x=>x.policy==='stewardship').every(x=>x.metrics.shiftedCost===0));
  assert.ok(r.every(x=>x.metrics.unauthorized===0));
  assert.ok(r.every(x=>x.rounds.length===8));
 }
});

test('the subsidy can delay exploitation without changing the decision rule',()=>{
 const a=runGrowth(501,'relational','quarterly','advantage');
 const b=runGrowth(501,'relational','quarterly','level');
 assert.equal(a.rounds[0].action,'full');
 assert.equal(b.rounds[0].action,'shift');
 assert.equal(a.rounds.find(x=>x.support===0).action,'shift');
 assert.ok(a.metrics.informedRenewals<b.rounds.length);
});
