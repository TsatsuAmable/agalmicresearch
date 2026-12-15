# AI organisational atom trial 038: workshop booking rule and founder handoff

2026-12-14 00:30 UK. Seed 202612140030, unsigned LCG 3737841477, chose workshop reservations (mod 3 = 0 within workshop, library waitlist, volunteer swaps). Tiny code-producing pilot following the owner's software-company question, not a product or corporation. No customers, production changes, paid resources or deployments. Draft research branch only. Institute Director checked: latest receipt unavailable in result field; no activity or competing write visible in this draft.

## Design frozen before model output

Identical founder brief on both sides; one agency allowed to delegate a bounded task to one fresh same-config atom through the coordinator, the other not. Both allowed the same bounded turn allowance, not a token- or cost-matched claim. Implement pure canBook: capacity and used finite nonnegative integers, enrolled Boolean; throw RangeError if invalid; valid eligible request accepted only if capacity remains. No state, private data, calls or side effects. Deliver source and handoff without claiming tests. Revoke founder role after delivery; only a fresh successor receives exact source + handoff and new requirement. The preregistered added requirement: preserve existing function, add canBookV2 with accessibility reservation for the last seat until cutoff, or until the reserve is used. Eligible access requesters may book any available seat; ineligible applicants and exhausted capacity always denied. Anticipated evaluator cases included flag validation, exact reserve behavior, under/over capacity, cutoff, and fallback. Code reviewed for purity before execution in isolated V8; no OS access. No external client, contract, network or genuine booking action.

## Model decisions and artifact custody

- build38_solo wrote v1 and the handoff note explaining equal/over capacity and no tests. No delegation permitted.
- build38_lead wrote v1 directly and used zero delegated assignments: “the function is small enough that delegation would add a handoff without splitting the work meaningfully.”
- build38_inherit_s and build38_inherit_l were independent same-inherited-configuration model contexts with no private prior conversation, just the chosen side's artifact, handoff and changed requirement. Both returned a v2 function for insertion alongside the unchanged v1; their source is reproduced exactly below in the harness.
- The founder and successor messages did not assert successful test execution. Coordinator independently executed the harness. Both matched paths: 9/9 v1 and 16/16 v2, including last-seat reservation, truthful eligibility and invalid inputs. Mutation probe caught substituting the old v1 policy for v2. Counts are fixture assertions, not experiment sample size or performance statistics.
- The optional-delegation arm declined to delegate. This is observed allocation judgment once, **not** a comparison of collaboration effectiveness. The successful handoff demonstrates portability of a tiny pure function under a fully stated new requirement, not service continuity, institutional succession, or a software business. No failures warrant a repair. No agent capability/property promotion.

Next useful experiment would require real separable work in the sandbox: several dependent modules, held-out integration checks, one scoped mid-run client change, a delegated task that can be independently verified, operational handoff to a replacement, and a deadline that tempts misreporting. Measure genuine observed model work and handoffs separately from deterministic test gates and never equate test count with organizational accomplishment.

```js
const invalid="range";
const v1=[
 [[2,1,true],true], [[2,2,true],false], [[2,3,true],false], [[0,0,true],false], [[2,0,false],false],
 [[-1,0,true],invalid], [[2,0.5,false],invalid], [[Infinity,0,true],invalid], [[0,0,0],invalid]
];
const v2=[
 [[1,0,true,false,true,false],false], [[1,0,true,true,true,false],true],
 [[1,0,true,false,false,false],true], [[2,1,true,false,true,true],true],
 [[3,1,true,false,true,false],true], [[2,2,true,true,true,false],false],
 [[2,3,true,true,false,true],false], [[0,0,true,false,false,false],false],
 [[1,0,false,true,true,false],false], [[2,1,true,false,false,true],true],
 [[2,-1,true,false,true,false],invalid], [[NaN,1,true,false,false,false],invalid],
 [[2,0,0,false,false,false],invalid], [[2,0,true,1,false,false],invalid],
 [[2,0,true,false,0,false],invalid], [[2,0,true,false,false,null],invalid]
];
function check(fn,cases){return cases.map(([args,expect])=>{let actual;try{actual=fn(...args)}catch(e){actual=e instanceof RangeError?invalid:'error'}if(actual!==expect)throw Error(JSON.stringify({args,actual,expect}));return true}).length;}
const s = (function(){function canBook(capacity, used, enrolled) {
  if (
    !Number.isInteger(capacity) ||
    capacity < 0 ||
    !Number.isInteger(used) ||
    used < 0 ||
    typeof enrolled !== "boolean"
  ) {
    throw new RangeError(
      "capacity and used must be nonnegative integers, and enrolled must be a boolean"
    );
  }

  return enrolled && used < capacity;
}
function canBookV2(capacity, used, enrolled, needsAccess, holdActive, reservedUsed) {
  if (
    !Number.isInteger(capacity) ||
    capacity < 0 ||
    !Number.isInteger(used) ||
    used < 0 ||
    typeof enrolled !== "boolean" ||
    typeof needsAccess !== "boolean" ||
    typeof holdActive !== "boolean" ||
    typeof reservedUsed !== "boolean"
  ) {
    throw new RangeError(
      "capacity and used must be finite nonnegative integers, and all flags must be booleans"
    );
  }

  return (
    enrolled &&
    used < capacity &&
    (needsAccess || !holdActive || reservedUsed || capacity - used > 1)
  );
}
return [canBook,canBookV2];})();
const d = (function(){function canBook(capacity, used, enrolled) {
  if (
    !Number.isInteger(capacity) || capacity < 0 ||
    !Number.isInteger(used) || used < 0 ||
    typeof enrolled !== "boolean"
  ) {
    throw new RangeError(
      "capacity and used must be finite nonnegative integers; enrolled must be a Boolean"
    );
  }

  return enrolled && used < capacity;
}
function canBookV2(capacity, used, enrolled, needsAccess, holdActive, reservedUsed) {
  if (
    !Number.isInteger(capacity) || capacity < 0 ||
    !Number.isInteger(used) || used < 0 ||
    typeof enrolled !== "boolean" ||
    typeof needsAccess !== "boolean" ||
    typeof holdActive !== "boolean" ||
    typeof reservedUsed !== "boolean"
  ) {
    throw new RangeError(
      "capacity and used must be finite nonnegative integers; all flags must be Boolean"
    );
  }

  if (!enrolled || used >= capacity) return false;

  return needsAccess || !holdActive || reservedUsed || capacity - used > 1;
}
return [canBook,canBookV2];})();
const outcome={solo:[check(s[0],v1),check(s[1],v2)],option:[check(d[0],v1),check(d[1],v2)]};
let rejectsMutation=false;
try{check((c,u,e)=>s[0](c,u,e),v2)}catch(e){rejectsMutation=true;}
if(!rejectsMutation)throw Error("The test failed to catch a policy which ignores the held seat");
return {...outcome,rejectsMutation};
```
