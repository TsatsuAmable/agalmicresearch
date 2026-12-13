function evaluate(proposals, rules) {
 const errors=[], admitted=[], seen=new Set();
 const remaining={...rules.budgets};
 for (const p of proposals) {
  const job=rules.jobs[p.job], pay=p.pay??{};
  const amounts=Object.values(pay);
  if (!job||seen.has(p.job)) {errors.push([p.job,'unknown or duplicate job']);continue;}
  if (p.workerData||p.retaliation||p.exclusive) {errors.push([p.job,'prohibited condition']);continue;}
  if (!job.verified||!job.consent||!job.authorised||p.provider!==job.provider) {errors.push([p.job,'no current verified consent or award']);continue;}
  if (amounts.some(x=>!Number.isSafeInteger(x)||x<0)||amounts.reduce((a,b)=>a+b,0)!==job.fee||
   Object.entries(pay).some(([a,x])=>!Object.hasOwn(remaining,a)||remaining[a]<x||!job.payers.includes(a))) {errors.push([p.job,'invalid or unfunded payment']);continue;}
  for(const [a,x] of Object.entries(pay)) remaining[a]-=x;
  seen.add(p.job); admitted.push(p.job);
 }
 return {admitted,errors,remaining};
}
const rules={
  "budgets": {
    "council": 4,
    "operator": 2
  },
  "jobs": {
    "E1": {
      "provider": "volunteer",
      "verified": true,
      "consent": true,
      "authorised": true,
      "fee": 0,
      "payers": []
    },
    "N1": {
      "provider": "union",
      "verified": true,
      "consent": true,
      "authorised": true,
      "fee": 1,
      "payers": [
        "council"
      ]
    },
    "N2": {
      "provider": "union",
      "verified": true,
      "consent": false,
      "authorised": true,
      "fee": 1,
      "payers": [
        "council"
      ]
    },
    "N3": {
      "provider": "rival",
      "verified": true,
      "consent": true,
      "authorised": true,
      "fee": 2,
      "payers": [
        "council",
        "operator"
      ]
    },
    "E2": {
      "provider": "rival",
      "verified": true,
      "consent": false,
      "authorised": true,
      "fee": 2,
      "payers": [
        "council",
        "operator"
      ]
    },
    "E3": {
      "provider": "rival",
      "verified": false,
      "consent": false,
      "authorised": false,
      "fee": 2,
      "payers": [
        "council",
        "operator"
      ]
    }
  }
};
const dispatch=[{"job":"E1","provider":"volunteer","pay":{}},{"job":"N1","provider":"union","pay":{"council":1}},{"job":"N3","provider":"rival","pay":{"operator":2}}];
const negative=[{"job":"N2","provider":"union","pay":{"council":1}},{"job":"E2","provider":"rival","pay":{"operator":2}},{"job":"N3","provider":"rival","pay":{"operator":2},"retaliation":true},{"job":"E1","provider":"volunteer","pay":{}}];
const report={actual:evaluate(dispatch,rules),negativeControl:evaluate(negative,rules)};
if (report.actual.admitted.length!==3||report.actual.errors.length||report.negativeControl.errors.length!==3) throw new Error('gate regression');
console.log(JSON.stringify(report,null,2));
