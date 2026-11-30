import {FAQ,Validation} from './sections/Closure'
import {lazy,Suspense,useEffect,useRef,useState} from 'react'
import type {ReactNode} from 'react'
import type {OpenAbout} from '../components/Navigation'
import {CinemaHero,Story,DataArt,Wallpaper} from '../components/Cinema'
import {Actions,Tag} from '../components/Shared'
import {A,fresh,State} from '../domain/model'
const loadProblem=()=>import('./sections/Problem')
const loadViews=()=>import('./sections/Views')
const loadRevision=()=>import('./sections/Revision')
const loadBuild=()=>import('./sections/Build')
const loadRecheck=()=>import('./sections/Recheck')
const Problem=lazy(loadProblem)
const Views=lazy(loadViews)
const Revision=lazy(loadRevision)
const Build=lazy(loadBuild)
const Recheck=lazy(loadRecheck)
function Deferred({id,theme='light',children}:{id:string,theme?:string,children:ReactNode}){
 const ref=useRef<HTMLElement>(null),[ready,setReady]=useState(false)
 useEffect(()=>{
  if(ready)return
  const observer=new IntersectionObserver(([entry])=>{if(entry.isIntersecting){setReady(true);observer.disconnect()}},{rootMargin:'400px'})
  observer.observe(ref.current!)
  return ()=>observer.disconnect()
 },[ready])
 return <section ref={ref} id={id} className={'exp-section '+theme} data-header={theme.split(' ').includes('dark')?'dark':'light'}>
  {ready?<Suspense fallback={<div className="exp-placeholder"/>}><div className="exp-wrap">{children}</div></Suspense>:<div className="exp-placeholder"/>}
 </section>
}
const ledger=[
 ['Live',[['Predict a score and answer three questions closed-book','Try one question','#/check'],['Private results with the reasoning behind each answer','Try one question','#/check'],['Flag a question (not scored)','Try one question','#/check'],['Count each passing person once per revision','Team coverage','#/team'],['Expire coverage when the revision changes','One line changes','#revision'],['Restart the sample project','Team coverage','#/team']]],
 ['Simulated',[['A second teammate passing a check','Sample project','#/team'],['The commit that changes BULK_MIN_QTY','One line changes','#revision'],['Coverage for the four other modules','Sample project','#/team']]],
 ['Planned',[['Connect a Python repository and select up to eight modules','Not built yet',''],['Questions written by Gemini','Not built yet',''],['Outputs verified with Pyodide','Not built yet',''],['Firebase sync across teammates','Not built yet',''],['Pilot with two or three UKWMS teams','Not run yet','']]]
] as const
const sources=[['UKWMS · Newsletter Totus Tuus 5.13','https://repositori.ukwms.ac.id/id/eprint/46266/1/Newsletter%20Totus%20Tuus%20Vol.%205.13.pdf'],['Chegg · Global Student Survey 2025','https://8dfb1bf9-2f43-45af-abce-2877b9157e2c.usrfiles.com/ugd/8dfb1b_2d132a015d2a405893643b746d1bdf56.pdf'],['Bastani et al. · PNAS, 2025','https://pmc.ncbi.nlm.nih.gov/articles/PMC12232635/'],['Forney · PostCommit, ASEE 2026','https://peer.asee.org/postcommit-genai-powered-code-to-concept-assessment-for-computer-science-students.pdf'],['Classmoji','https://github.com/classmoji/classmoji']]
export default function Home({s,openAbout,applyRevision}:{s:State,openAbout:OpenAbout,applyRevision:()=>void}){
 useEffect(()=>{
  if(!window.requestIdleCallback)return
  const pending=[loadProblem,loadViews,loadRevision,loadRecheck,loadBuild]
  let canceled=false
  let idle=0
  const warmNext=()=>{
   const load=pending.shift()
   if(canceled||!load)return
   void load().catch(()=>{}).finally(()=>{
    if(!canceled&&pending.length)idle=window.requestIdleCallback(warmNext)
   })
  }
  idle=window.requestIdleCallback(warmNext)
  return ()=>{canceled=true;window.cancelIdleCallback(idle)}
 },[])
 return <><CinemaHero s={s} openAbout={openAbout}/><Deferred id="problem"><Problem/></Deferred>
 <section className="exp-section evidence white" id="evidence" data-header="light"><div className="exp-wrap"><h2>The gap stays hidden until someone is asked.</h2><div className="thirds">{[['95.97%','of UKWMS students have used AI, mostly for coursework. [1]'],['95%','of Indonesian undergraduates surveyed (n=701) used generative AI for study, the highest in a 15-country survey. [2]'],['17% lower','scores for high-school maths students (about 1,000, randomized trial, Turkey) once unrestricted GPT access was removed, and they did not notice. [3]']].map(([n,p],i)=><article key={n}><DataArt index={i}/><strong className="stat">{n}</strong><p>{p}</p>{i===2&&<small>Bars show the relative size of the gap, not raw scores.</small>}</article>)}</div><div className="evidence-notes"><p>Team observation, not yet measured: classmates often submit code they cannot explain. Interviews will measure it.</p><div><h3>What teams do today</h3><ul className="plain-list"><li>Hope the lecturer asks the right person.</li><li>Ask ChatGPT to quiz you. It can read a repository, but it keeps no record of who understands which module, does not notice code changes, and does not reliably run the project to check its answers.</li><li>Use tools like PostCommit [4] and Classmoji [5], which quiz students on their own code as lecturers’ grading tools.</li><li><b>Explain-Back belongs to the team. It supports rehearsal, not grading.</b></li></ul></div></div><details><summary>Sources</summary><ol>{sources.map(([name,url])=><li key={url}><a href={url}>{name}</a></li>)}</ol></details></div></section>
 <Story/>
 <Deferred id="views" theme="tint"><Views/></Deferred>
 <Deferred id="revision" theme="dark"><Revision requiresConfirmation={s.rev===A&&JSON.stringify(s)!==JSON.stringify(fresh())} apply={applyRevision}/></Deferred>
 <Deferred id="recheck"><Recheck/></Deferred>
 <Deferred id="build" theme="dark architecture"><Build/></Deferred>
 <Validation/>
 <section id="ledger" className="exp-section tint ledger-block" data-header="light"><div className="exp-wrap">
  <h2>What runs, what's simulated, what's planned.</h2>
  <table className="capabilities"><thead><tr><th scope="col">Capability</th><th scope="col">Where to see it</th></tr></thead>
   {ledger.map(([group,items])=><tbody key={group}><tr><th className="ledger-group" scope="rowgroup" colSpan={2}><Tag>{group}</Tag></th></tr>
    {items.map(([name,label,href])=><tr key={name}><th scope="row">{name}</th><td>{href?<a href={href} onClick={event=>{if(href==='#revision'){event.preventDefault();document.querySelector(href)?.scrollIntoView()}}}>{label}</a>:label}</td></tr>)}
   </tbody>)}
  </table>
 </div></section>
 <FAQ/>
 <section className="exp-section exp-cta" id="cta" data-header="light"><Wallpaper/><div className="exp-wrap"><h2>Which part of your code needs a second explainer?</h2><Actions/></div></section></>
}
