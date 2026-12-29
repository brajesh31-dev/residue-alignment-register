import assert from "node:assert/strict";
import test from "node:test";
import {initial,valid,inspect,markerX,commit,undo} from "../site/model.mjs";
test("all bounded congruence configurations",()=>{
 for(let m=2;m<=9;m++)for(let n=2;n<=9;n++){
  let p=1;while(p%m||p%n)p++;
  let gcd=1;
  for(let d=1;d<=Math.min(m,n);d++)if(m%d===0&&n%d===0)gcd=d;
  for(let a=0;a<m;a++)for(let b=0;b<n;b++){
   const r=inspect({m,a,n,b}),aa=[],bb=[],cc=[];
   for(let x=0;x<p;x++){
    if(x%m===a)aa.push(x);
    if(x%n===b)bb.push(x);
    if(x%m===a&&x%n===b)cc.push(x);
   }
   assert.deepEqual(r,{gcd,period:p,trackA:aa,trackB:bb,common:cc,
    compatible:(a-b)%gcd===0});
   assert.equal(r.compatible,cc.length===1);
   assert.ok(cc.length<=1);
   assert.equal(markerX(0,p),20);assert.equal(markerX(p-1,p),300);
   for(const x of [...aa,...bb]){
    assert.ok(Math.abs((markerX(x,p)-20)*(p-1)/280-x)<1e-10);
   }
  }
 }
});
test("exact marks, invalid states",()=>{
 assert.deepEqual(inspect(initial),{gcd:2,period:12,trackA:[1,5,9],trackB:[3,9],
  common:[9],compatible:true});
 assert.deepEqual(inspect({m:4,a:0,n:6,b:1}).common,[]);
 assert.deepEqual(inspect({m:5,a:2,n:7,b:3}).common,[17]);
 assert.deepEqual(inspect({m:9,a:8,n:9,b:8}).common,[8]);
 assert.deepEqual(inspect({m:2,a:0,n:2,b:0}).common,[0]);
 assert.deepEqual(inspect({m:8,a:7,n:9,b:8}).common,[71]);
 for(const s of [null,{}, {m:1,a:0,n:2,b:0},{m:10,a:0,n:2,b:0},
  {m:2,a:2,n:2,b:0},{m:2,a:0,n:2,b:-1},{m:2,a:0,n:2,b:0.5}]){
  assert.equal(valid(s),false);assert.equal(inspect(s),null);
 }
});
test("snapshot transactions",()=>{
 let applied={...initial},history=[];
 ({applied,history}=commit(applied,{m:4,a:0,n:6,b:1},history));
 assert.equal(history.length,1);
 ({applied,history}=commit(applied,{m:4,a:4,n:6,b:1},history));
 assert.equal(history.length,1);
 ({applied,history}=undo(applied,history));assert.deepEqual(applied,initial);
 assert.equal(history.length,0);
 for(let i=0;i<40;i++)({applied,history}=commit(applied,{m:2,a:i%2,n:2,b:0},history));
 assert.equal(history.length,32);
});
