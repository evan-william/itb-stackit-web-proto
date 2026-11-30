import {useState} from 'react'
import {people,privateExample,teamExample} from '../../domain/examples'
import {Meter,Tag} from '../../components/Shared'

export default function Views(){
 const [person,setPerson]=useState(0),[showPrivacy,setPrivacy]=useState(false)
 const result=privateExample(person)
 return <>
 <h2>What you see. What your team sees.</h2><p className="exp-lead">Your answers stay with you. The team gets one number per module.</p>
 <fieldset className="segments view-switch"><legend>View as</legend>{people.map((name,i)=><label key={name}><input type="radio" name="view-as" aria-label={name} checked={person===i} onChange={()=>setPerson(i)}/><span className="wide-choice">{name}</span><span className="narrow-choice" aria-hidden="true">{i?i+1:name}</span></label>)}</fieldset>
 <small>Example team. In the product you only ever see your own result.</small>
 <div className="editorial example-columns">
  <article className="exp-panel personal-example" key={person} data-testid="private-example">
   <h3><svg aria-hidden="true" className="private-lock" viewBox="0 0 20 20" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="4" y="9" width="12" height="9" rx="2"/><path d="M7 9V6a3 3 0 1 1 6 0v3"/></svg> Private to {people[person]}</h3>
   {result?<><div className="personal-score"><strong>{result.score}/3</strong><Tag>{result.passed?'Passed':'Not yet'}</Tag></div>
   <p>You predicted {result.prediction}. You got {result.score}. {result.prediction===result.score?'Your prediction matched.':result.prediction<result.score?'You underestimated by '+(result.score-result.prediction)+'.':'You overestimated by '+(result.prediction-result.score)+'.'}</p>
   <ol className="private-review">{result.review.map(({question,option},i)=><li key={i}><b>Q{i+1} · Chose {option.text}</b><p>{option.correct?'Correct. '+question.explanation:'Correct is '+question.options.find(entry=>entry.correct)?.text+'. '+option.why}</p></li>)}</ol></>:<p>Hasn't taken the check yet.</p>}
  </article>
  <article className="exp-panel" data-testid="team-example">
   <h3>What your team sees</h3><div className="line"><Meter ids={['you','m2']}/><Tag>Covered</Tag></div><p>Covered. Two teammates can explain this.</p>
   <ul className="module-example">{teamExample.map(([file,count])=><li key={file}><code>{file}</code>{file.includes('queue')&&<small className="study-label">● Study first</small>}<strong>{count}/4</strong></li>)}</ul>
   <small>Sample coverage for the other modules.</small>
   <button className="text about-trigger who-passed" onClick={()=>setPrivacy(true)}>Who passed?</button>
   {showPrivacy&&<p role="status" className="private-explanation">The team view has counts only. Names, answers and scores stay private to each person.</p>}
  </article>
 </div>
 <small>Example state, separate from your sample project.</small>
 </>
}
