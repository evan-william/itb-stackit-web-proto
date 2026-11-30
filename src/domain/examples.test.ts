import {describe,expect,it} from 'vitest'
import {A,B} from './model'
import {comparison,discountedTotal,exposureChance,pickTeammate,privateExample} from './examples'

describe('landing examples',()=>{
 it('models a uniform pick across four teammates',()=>{
  expect([0,1,2,3,4].map(exposureChance)).toEqual([100,75,50,25,0])
  expect([0,.25,.5,.99].map(pickTeammate)).toEqual([0,1,2,3])
 })
 it('uses fixed private outcomes with two passes',()=>{
  expect([0,1,2,3].map(index=>privateExample(index)?.score??null)).toEqual([3,2,1,null])
  expect([0,1,2,3].filter(index=>privateExample(index)?.passed)).toHaveLength(2)
 })
 it('changes only five-item orders for the verified inputs',()=>{
  expect(comparison.map(({before,after})=>[before,after])).toEqual([[43200,43200],[51000,54000],[57000,60000],[61200,61200]])
  for(let qty=0;qty<=50;qty++)for(const member of [false,true]){
   expect(discountedTotal(12000,qty,member,A)!==discountedTotal(12000,qty,member,B)).toBe(qty===5)
  }
 })
})
