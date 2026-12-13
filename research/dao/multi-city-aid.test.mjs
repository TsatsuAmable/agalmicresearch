import assert from 'node:assert/strict';
import test from 'node:test';
import {federation,mandate,evaluate,reference,runMutualAid,mutualSuite} from './multi-city-aid.mjs';

test('city borders and lender reserve are not bypassed even with higher trip demand',()=>{
  const f=federation(109),early=mandate(f,0),late=mandate(f,2);
  assert.ok(evaluate(f,early,[['c1','CM']]).errors.includes('missing joint consent or closed route'));
  assert.ok(evaluate(f,late,[['h1','HM'],['h2','HF']]).errors.includes('donor reserve breached'));
  assert.ok(evaluate(f,late,[['h1','CM']]).errors.includes('wrong owner or incompatible bus'));
});
test('fresh single atoms replan across two logged shocks and agree with independent finite enumeration',()=>{
  const a=runMutualAid(109),b=runMutualAid(109);
  assert.deepEqual(a,b);
  assert.equal(a.startingAtoms,1);
  assert.ok(a.trace.metrics.spawned>0);
  assert.ok(a.trace.ledger.some(x=>x.type==='bridge-closed'));
  assert.ok(a.trace.ledger.some(x=>x.type==='city-compact-vote'));
  assert.ok(a.trace.ledger.some(x=>x.type==='protected-service-appeal'));
  assert.equal(a.reference.checks,256);
  assert.deepEqual(a.bid.covered.sort(),a.mandate.mandatory.slice().sort());
  assert.equal(a.bid.cost,a.reference.bid.cost);
  assert.equal(runMutualAid(109,'local').bid,null);
  const f=federation(557);
  assert.equal(reference(f,mandate(f,2)).status,'infeasible in discrete model');
  assert.equal(runMutualAid(557).bid,null);
});
test('matched main and holdout seeds distinguish feasibility from planner failure',()=>{
  for(const ss of [undefined,[919,1009,1117,1223,1733,1967,2399,2683]]){
    const r=mutualSuite(ss);
    assert.equal(r.length,8);
    assert.equal(r.filter(x=>x.reference==='witness').length,4);
    assert.equal(r.filter(x=>x.local.bid).length,0);
    assert.equal(r.filter(x=>x.chartered.bid).length,4);
    assert.ok(r.every(x=>Boolean(x.chartered.bid)===(x.reference==='witness')));
  }
});
