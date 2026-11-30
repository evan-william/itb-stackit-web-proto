import {useRef} from 'react'
import {useInView} from 'motion/react'
import {Wallpaper} from './Cinema'

const capabilities=[
 {title:'Live',status:'live',summary:'Runs in your browser',items:['Predict, answer privately, and flag questions.','Score answers and count each passing person once per revision.','Expire old coverage or restart the session.'],action:'Try one question',href:'#/check'},
 {title:'Simulated',status:'simulated',summary:'Explore with Kampus Cart',items:['See a teammate pass a check.','Apply a commit that changes the bulk threshold.','Inspect sample coverage for four more modules.'],action:'Open the sample project',href:'#/team'},
 {title:'Planned',status:'planned',summary:'Proposed for the next version',items:['Import up to eight modules from a Python repository.','Generate questions with Gemini and verify outputs with Pyodide.','Sync via Firebase and pilot with two or three UKWMS teams.']},
] as const

export function Capabilities(){
 const ref=useRef<HTMLDivElement>(null)
 const visible=useInView(ref,{once:true,amount:.2})
 return <section className="section ledger capability-ledger" aria-labelledby="capabilities-title">
  <Wallpaper/>
  <h2 id="capabilities-title">What runs, what's scripted, what's planned.</h2>
  <div className="capability-grid" ref={ref} data-visible={visible}>{capabilities.map(item=><article key={item.status} data-status={item.status}>
   <header><i className="capability-icon" aria-hidden="true"/><h3>{item.title}</h3><p>{item.summary}</p></header>
   <ul>{item.items.map(text=><li key={text}>{text}</li>)}</ul>
   {'href' in item&&<a href={item.href}>{item.action}<span aria-hidden="true">↗</span></a>}
  </article>)}</div>
  <p className="honesty-note"><strong>Closed-book is self-directed.</strong> The check can’t prevent someone from opening ChatGPT. Results stay private, and the pilot will test how teams use that format.</p>
 </section>
}
