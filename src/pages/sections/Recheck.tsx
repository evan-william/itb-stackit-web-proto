import {useState} from 'react'
import {A,B,questions} from '../../domain/model'
import {comparison} from '../../domain/examples'

export default function Recheck(){
 const [selected,setSelected]=useState(-1),[numbers,setNumbers]=useState(false)
 const question=questions[B][2],option=question.options[selected]
 return <>
  <h2>The re-check asks about what changed.</h2>
  <p className="exp-lead">Questions for the new revision are written for the new code, so old knowledge doesn't carry over by default.</p>
  <div className="editorial example-columns">
   <article><small>Before · a1f3c9e</small><h3>{questions[A][2].prompt}</h3><p>It asks how the function behaves.</p></article>
   <article><small>After · 7d2e4b8</small><fieldset className="recheck-options">
    <legend>{question.prompt}</legend>
    {question.options.map((choice,index)=><label key={choice.text}><input type="radio" name="recheck-example" checked={selected===index} onChange={()=>setSelected(index)}/>{choice.text}</label>)}
   </fieldset>
   {option&&<div aria-live="polite"><p><b>{option.correct?'Correct.':'Not quite.'}</b> {option.why}</p><p>{question.explanation}</p></div>}
   </article>
  </div>
  {selected<0&&!numbers&&<button className="text about-trigger" onClick={()=>setNumbers(true)}>Show me the numbers</button>}
  {(option||numbers)&&<table className="comparison">
   <caption>discounted_total(unit_price, qty, is_member)</caption>
   <thead><tr><th scope="col">Arguments</th><th scope="col">a1f3c9e</th><th scope="col">7d2e4b8</th></tr></thead>
   <tbody>{comparison.map(({input,before,after,changed})=><tr key={input} className={changed?'changed':''}><th scope="row"><code>{input}</code></th><td>{before}</td><td>{after}{changed&&<small>changed</small>}</td></tr>)}</tbody>
  </table>}
  {(option||numbers)&&<small>Checked against real Python at a unit price of 12000 for every quantity from 0 to 50, for members and non-members. Only quantity 5 changes.</small>}
 </>
}
