import test from 'node:test';
import assert from 'node:assert/strict';
import * as sim from './world-timed-relief.mjs';

test('a permit valid at booking can expire before the authority needs it',()=>{
 const f=sim.worldFixture(300);
 const p=sim.worldRules(f,2);
 assert.equal(p.expiry.portClinic,1);
 const bad=sim.judgeWorld(f,p,['clinic-cheap','food-late',null]);
 assert.ok(bad.errors.includes('portClinic expired at handoff'));
 assert.equal(sim.judgeWorld(f,p,['clinic-hub','food-late',null]).eligible,true);
});

test('one remaining hub slot cannot serve two individually eligible obligations',()=>{
 const f=sim.worldFixture(303),p=sim.worldRules(f,2);
 assert.ok(sim.judgeWorld(f,p,['clinic-hub','food-hub',null]).errors.includes('hub capacity at slot 2'));
 assert.ok(sim.judgeWorld(f,p,['clinic-hub','food-late',null]).errors.includes('food misses deadline'));
 assert.equal(sim.exactWorld(f,p).best,null);
});

test('timed screening reaches every feasible optimum and does not authorize infeasible ones',()=>{
 for(const split of ['main','holdout']){
  const rows=sim.worldSuite(split);
  assert.equal(rows.length,8);
  assert.equal(rows.filter(x=>x.reference.best).length,4);
  assert.ok(rows.some(x=>x.reference.best&&!x.snapshot.bid));
  for(const r of rows){
   assert.deepEqual(r.timed.bid,r.reference.best);
   assert.deepEqual(r.wide.bid,r.reference.best);
  }
 }
});

test('every run grows from one atom and revises work after external updates',()=>{
 const run=sim.runWorld(300);
 assert.equal(run.initialAtoms,1);
 assert.equal(run.trace.jobs.every(j=>j.revision===3),true);
 assert.ok(run.trace.ledger.some(e=>e.type==='independent-renewal-recorded'));
 assert.deepEqual(sim.runWorld(300),run);
});
