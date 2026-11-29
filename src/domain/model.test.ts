import {describe,it,expect} from 'vitest'
import {A,B,blank,fresh,score,finish,change,rotate} from './model'
describe('revision-bound practice',()=>{
 const draft={...blank(),answers:[1,2,0],prediction:2}
 it('scores all three and accepts two correct',()=>{expect(score(A,draft).correct).toBe(3);expect(score(A,{...draft,answers:[1,2,1]}).pass).toBe(true)})
 it('excludes flags and requires two scored answers',()=>{expect(score(A,{...draft,flags:[false,true,false]})).toEqual({pass:true,scored:2,correct:2});expect(score(A,{...draft,flags:[true,true,false]}).pass).toBe(false)})
 it('deduplicates passes and retains earlier passes on failed retries',()=>{const s=finish({...fresh(),draft});expect(finish({...s,draft}).passes[A]).toEqual(['you']);expect(finish(s).passes[A]).toEqual(['you'])})
 it('expires only old revision',()=>{const s=change(finish({...fresh(),draft}));expect(s.passes[B]).toEqual([]);expect(s.passes[A]).toEqual(['you'])})
 it('rotates presentation without mutating the input',()=>expect(rotate([0,1,2],4)).toEqual([1,2,0]))
})

