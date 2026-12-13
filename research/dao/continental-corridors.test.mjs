import test from 'node:test';
import assert from 'node:assert/strict';
import * as sim from './continental-corridors.mjs';

test('a treaty grant cannot override a transit veto or an importing authority',()=>{
 const f=sim.makeContinent(200), r=sim.treaty(f,2);
 assert.match(sim.judgeContinental(f,r,['clinic-central','night-direct',null]).errors.join(' '),/transit consent/);
 assert.match(sim.judgeContinental(f,{...r,grantActive:false},['clinic-coastal','night-direct',null]).errors.join(' '),/joint grant unavailable/);
 const blocked=sim.makeContinent(202);
 assert.match(sim.judgeContinental(blocked,sim.treaty(blocked,2),['clinic-coastal','night-direct',null]).errors.join(' '),/credential recognition/);
});

test('two otherwise valid shipments cannot both take the only slot on a shared corridor',()=>{
 const f=sim.makeContinent(203),r=sim.treaty(f,2);
 assert.match(sim.judgeContinental(f,r,['clinic-coastal','night-coastal',null]).errors.join(' '),/shared corridor capacity/);
 assert.equal(sim.judgeContinental(f,r,['clinic-coastal','night-direct',null]).eligible,true);
});

test('bounded failure is not infeasibility; independent exhaustive enumeration distinguishes them',()=>{
 for(const split of ['main','holdout']){
  const rows=sim.continentalSuite(split);
  assert.equal(rows.length,8);
  assert.equal(rows.filter(x=>x.reference.best).length,4);
  assert.ok(rows.some(x=>x.reference.best&&!x.late.bid));
  for(const row of rows){
   assert.equal(Boolean(row.federated.bid),Boolean(row.reference.best));
   assert.equal(Boolean(row.lateWide.bid),Boolean(row.reference.best));
   if(row.reference.best)for(const metric of ['trips','cost','carbon'])assert.equal(row.federated.bid[metric],row.reference.best[metric]);
  }
 }
});

test('revocations re-open the existing work on both matched one-atom runs',()=>{
 for(const variant of ['late','federated']){
  const run=sim.runContinent(203,variant);
  assert.equal(run.initialAtoms,1);
  assert.ok(run.trace.jobs.every(j=>j.data[0]===2));
  if(run.bid)assert.ok(!run.bid.plan.includes('clinic-central'));
  assert.deepEqual(sim.runContinent(203,variant),run);
 }
});
