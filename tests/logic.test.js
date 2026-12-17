"use strict";
const assert = require("node:assert/strict");
const { decision, examples, sources } = require("../logic.js");
const go = (k,e,t,s="matched") => decision(k,s,e,t);
const bakery=go("bakery",5,12);
assert.deepEqual([bakery.kind,bakery.cost,bakery.ceiling,bakery.minimum],["test",40,100,3]);
assert.equal(go("bakery",5,30).kind,"keep");
assert.equal(go("bakery",0,0).kind,"keep");
assert.equal(go("costumes",8,9).kind,"adapt");
assert.equal(go("plants",9,6).kind,"other");
assert.equal(go("plants",9,6,"unclear").kind,"verify");
assert.equal(go("bakery",5,12,"unclear").show,false);
let checks=0;
for (const [k,item] of Object.entries(examples)) {
  for (const evidence of Object.keys(sources)) {
    for (let e=0;e<=20;e++) for(let sec=0;sec<=60;sec+=3) {
      const result=go(k,e,sec,evidence);
      const possible=[];
      for(let prevented=1;prevented<=e;prevented++)
        if (prevented*item.loss*60 > 200*sec) possible.push(prevented);
      assert.equal(result.cost*60,200*sec);
      assert.equal(result.ceiling,e*item.loss);
      assert.ok(result.title && result.reason && result.trial);
      if (evidence==="unclear") assert.equal(result.kind,"verify");
      else if (!e) assert.equal(result.kind,"keep");
      else if (k==="plants") assert.equal(result.kind,"other");
      else if (!possible.length) assert.equal(result.kind,"keep");
      else {
        assert.equal(result.kind,k==="costumes"?"adapt":"test");
        assert.equal(result.minimum,possible[0]);
      }
      checks++;
    }
  }
}
assert.equal(checks,2646);
for (const args of [["x",0,0],["constructor",5,0],["bakery",21,3],["bakery",1.1,12],
                    ["plants",4,1],["plants",4,-3],["costumes",5,63],["bakery",2,3,"bad"]])
  assert.throws(()=>go(...args),RangeError);
console.log(checks+" combinations and edge cases passed.");
