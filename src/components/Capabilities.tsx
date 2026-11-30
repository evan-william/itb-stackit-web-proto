import {useRef} from 'react'
import {useInView} from 'motion/react'
import {Wallpaper} from './Cinema'

const capabilities=[
 {title:'Live',status:'live',summary:'Runs in your browser',items:['Predict, answer privately, and flag questions.','Score answers and count each passing person once per revision.','Expire old coverage or restart the session.'],action:'Try one question',href:'#/check'},
 {title:'Simulated',status:'simulated',summary:'Explore with Kampus Cart',items:['See a teammate pass a check.','Apply a commit that changes the bulk threshold.','Inspect sample coverage for four more modules.'],action:'Open the sample project',href:'#/team'},
 {title:'Planned',status:'planned',summary:'Proposed for the next version',items:['Import up to eight modules from a Python repository.','Generate questions with Gemini and verify outputs with Pyodide.','Sync via Firebase and pilot with two or three UKWMS teams.']},
] as const

const statusMarks={
 live:<><path d="M3.5 12h4l2-5 3.2 10 2.3-5h5.5"/><circle cx="20.5" cy="12" r="1.3" fill="currentColor" stroke="none"/></>,
 simulated:<><circle cx="5.5" cy="6" r="2"/><circle cx="18.5" cy="6" r="2"/><circle cx="18.5" cy="18" r="2"/><path d="M7.5 6h9M5.5 8v3a7 7 0 0 0 7 7h4"/></>,
 planned:<><path d="M4 18c4 0 4-9 8-9h8" strokeDasharray="2 3"/><path d="m16 5 4 4-4 4"/><circle cx="4" cy="18" r="1.6" fill="currentColor" stroke="none"/></>,
}

export function Capabilities(){
 const ref=useRef<HTMLDivElement>(null)
 const visible=useInView(ref,{once:true,amount:.2})
 return <section className="section ledger capability-ledger" aria-labelledby="capabilities-title">
  <Wallpaper/>
  <h2 id="capabilities-title">What runs, what's scripted, what's planned.</h2>
  <div className="capability-grid" ref={ref} data-visible={visible}>{capabilities.map(item=><article key={item.status} data-status={item.status}>
   <header><span className="capability-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">{statusMarks[item.status]}</svg></span><h3>{item.title}</h3><p>{item.summary}</p></header>
   <ul>{item.items.map(text=><li key={text}>{text}</li>)}</ul>
   {'href' in item&&<a href={item.href}>{item.action}<span aria-hidden="true">↗</span></a>}
  </article>)}</div>
  <p className="honesty-note"><strong>Closed-book is self-directed.</strong> The check can’t prevent someone from opening ChatGPT. Results stay private, and the pilot will test how teams use that format.</p>
 </section>
}
