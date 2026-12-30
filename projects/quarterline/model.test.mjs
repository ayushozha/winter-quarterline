import test from "node:test"
import assert from "node:assert/strict"
import {compare} from './model.mjs'
test('October 2026 matches national release',()=>{
 const {b,diff}=compare('10','2019')
 assert.equal(b.total,145456)
 assert.equal(b.total-b.late,91762)
 assert.equal(diff.toFixed(1),'24.9')
})
test('comparison has all eight years and valid counts',()=>{
 for(let i=1;i<=10;i++){
  const {rows}=compare(String(i).padStart(2,'0'),'2025')
  assert.equal(rows.length,8)
  assert.ok(rows.every(r=>r.pct>=0&&r.pct<=100))
 }
 assert.throws(()=>compare('10','2026'))
})
