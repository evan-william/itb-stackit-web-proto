import {useEffect,useRef,useState} from 'react'
import {A,B} from '../../domain/model'
import {discountedTotal} from '../../domain/examples'
import {Code,Jump,Meter,Tag} from '../../components/Shared'
import {useStillMotion} from '../../motionPolicy'

export default function Revision({requiresConfirmation,apply}:{requiresConfirmation:boolean,apply:()=>void}){
 const [step,setStep]=useState(0),[confirm,setConfirm]=useState(false)
 const motionOff=useStillMotion(),timers=useRef<number[]>([]),opener=useRef<HTMLButtonElement>(null),approve=useRef<HTMLButtonElement>(null)
 useEffect(()=>()=>timers.current.forEach(clearTimeout),[])
 useEffect(()=>{if(confirm)approve.current?.focus()},[confirm])
 const rev=step>=3?B:A,expired=step>=6,done=step>=8,running=step>0&&!done
 function commit(){
  if(motionOff){setStep(8);return}
  setStep(1)
  timers.current=[200,500,700,1000,1100,1300,1500].map((delay,index)=>window.setTimeout(()=>setStep(index+2),delay))
 }
 function close(){setConfirm(false);opener.current?.focus()}
 return <>
  <h2>One line changes. Your answer expires.</h2>
  <p className="exp-lead">A teammate adjusts a constant. No function body changes. The same call now returns something else, and every result tied to the old revision stops counting.</p>
  <div className="editorial revision-grid">
   <article className="revision-editor">
    <header><code>cart/pricing.py</code><Tag>{'rev '+rev}</Tag></header>
    <Code rev={step>=2?B:A} range={[5,5]} folded/>
   </article>
   <article className="revision-console">
    <small>Call</small><code>discounted_total(12000, 5, True)</code>
    <small>Returns</small><strong className="console-value" key={step===4?'running':step>=5?'new':'old'}>{step===4?'Running…':discountedTotal(12000,5,true,step>=5?B:A)}</strong>
    <div className="proof line"><Meter ids={expired?[]:['you','m2']} expired={expired}/>{step>=7&&<span className="revision-expired"><Tag>Expired</Tag></span>}</div>
    <small>{expired?'Earlier passes no longer count.':'2 teammates passed on a1f3c9e'}</small>
    {done&&<div className="revision-result"><p>Your answer of 51000 was right on a1f3c9e. On 7d2e4b8 it is 54000.</p><p>No function body changed. Only line 5 did.</p></div>}
   </article>
  </div>
  <p aria-live="polite" className="sr">{done?'Commit applied. The call now returns 54000. 2 results on a1f3c9e expired.':''}</p>
  {done?<div className="actions revision-actions">
   <div className="restart"><button ref={opener} aria-expanded={confirm} onClick={()=>requiresConfirmation?setConfirm(true):apply()}>Re-check cart/pricing.py</button>
   {confirm&&<div className="restart-popover" role="dialog" aria-labelledby="revision-confirm" onKeyDown={event=>{
    if(event.key==='Escape'){event.preventDefault();close()}
    if(event.key==='Tab'){event.preventDefault();(document.activeElement===approve.current?event.currentTarget.querySelector<HTMLButtonElement>('.secondary'):approve.current)?.focus()}
   }}><h3 id="revision-confirm">Apply the simulated commit?</h3><p>Your sample project moves to revision 7d2e4b8 and earlier results on a1f3c9e expire.</p><div className="actions"><button ref={approve} onClick={apply}>Apply and re-check</button><button className="secondary" onClick={close}>Cancel</button></div></div>}
   </div>
   <Jump to="team" secondary>Open the sample project</Jump>
   <button className="secondary" onClick={()=>{setStep(0);setConfirm(false)}}>Undo the commit</button>
  </div>:<div className="actions revision-actions"><button onClick={commit} disabled={running}>{running?'Running…':'Commit: Bulk discount starts at 6 items'}</button><small>rev 7d2e4b8</small></div>}
  <small>Example state, separate from your sample project.</small>
 </>
}
