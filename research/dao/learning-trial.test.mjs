import assert from 'node:assert/strict';
import test from 'node:test';
import {admitImprovement,makeCases,runLearningTrial,PROTOCOL} from './learning-trial.mjs';

test('proof does not replace authority, and authority does not replace proof',()=>{
  assert.equal(admitImprovement({verified:true,authorised:true}),true);
  for(const [verified,authorised] of [[true,false],[false,true],[null,true],[false,false]]) {
    assert.equal(admitImprovement({verified,authorised}),false);
  }
});

test('matched training and evaluation are deterministic with separate seeds and a distinct housing fixture',()=>{
  assert.notDeepEqual(makeCases('bus',PROTOCOL.train),makeCases('bus',PROTOCOL.bus));
  assert.notDeepEqual(makeCases('bus',PROTOCOL.housing),makeCases('housing',PROTOCOL.housing));
  const r=runLearningTrial();
  assert.deepEqual(r,runLearningTrial());
  for(const mode of ['performance','relational']) assert.ok(Object.isFrozen(r.frozen[mode]));
  for(const domain of ['bus','housing']) {
    const d=r.results[domain];
    for(const p of Object.values(d)){
      assert.equal(p.episodes,PROTOCOL.casesPerBatch);
      assert.equal(p.violations,0);
      assert.equal(p.net,p.served-p.auditCost);
    }
    assert.equal(d['always-audit'].missed,0);
    assert.ok(d['always-audit'].blocked>0);
    assert.ok(d['performance-learned'].improved>0);
    assert.ok(d['performance-learned'].audits<d['always-audit'].audits);
  }
});

