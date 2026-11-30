import type {OpenAbout} from '../components/Navigation'
import {useEffect,useRef,useState} from 'react'
import {A,B,State,fresh} from '../domain/model'
import {Jump,Meter,Tag} from '../components/Shared'
const samples=[['orders','Order lifecycle and status',3],['menu','Menu items and availability',2],['queue','Pickup queue ordering',1],['receipts','Receipt formatting',4]] as const
const messages=['Nobody can explain this yet. Pick one person to study it and take the check first.',"Only one person can explain this. If the lecturer asks someone else, you're exposed.",'Covered. Two teammates can explain this.','Covered. Three teammates can explain this.','Everyone can explain this.']
function Restart({enabled,onRestart}:{enabled:boolean,onRestart:()=>void}){
 const [open,setOpen]=useState(false),trigger=useRef<HTMLButtonElement>(null),start=useRef<HTMLButtonElement>(null)
 useEffect(()=>{if(open)start.current?.focus()},[open])
 function close(){setOpen(false);trigger.current?.focus()}
 return <div className="restart">
  <button ref={trigger} className="text" aria-expanded={open} aria-disabled={!enabled} title={!enabled?'Nothing to restart yet':undefined} onClick={()=>{if(enabled)setOpen(value=>!value)}}>↺ Restart sample project</button>
  {!enabled&&<small>Nothing to restart yet</small>}
  {open&&<div role="dialog" className="restart-popover" aria-labelledby="restart-heading" onKeyDown={e=>{
   if(e.key==='Escape'){e.preventDefault();close()}
   if(e.key==='Tab'){e.preventDefault();(document.activeElement===start.current?e.currentTarget.querySelector<HTMLButtonElement>('.secondary'):start.current)?.focus()}
  }}>
   <h2 id="restart-heading">Restart the sample project?</h2>
   <p>This clears your results, any simulated teammates, and the code change. Everything returns to revision a1f3c9e at 0/4.</p>
   <div className="actions"><button ref={start} onClick={()=>{close();onRestart()}}>Restart</button><button className="secondary" onClick={close}>Cancel</button></div>
  </div>}
 </div>
}

export function Team({s,peer,commit,restart,openAbout}:{s:State,peer:()=>void,commit:()=>void,restart:()=>void,openAbout:OpenAbout}){
 const ids=s.passes[s.rev],n=ids.length,updated=s.rev===B,k=s.passes[A].length
 return <section className="page team">
  <div className="team-title"><div><div className="line"><b>Kampus Cart</b><Tag>Sample project</Tag></div><h1>Who can explain what, without names.</h1>
  <p>A sample team of four, five modules selected (up to eight allowed). Answers and scoring run live in your browser; teammate activity is simulated.</p>
  <button className="text about-trigger" onClick={openAbout}>What's live vs. simulated</button></div>
  <Restart key={s.rev} enabled={JSON.stringify(s)!==JSON.stringify(fresh())} onRestart={restart}/>
  </div>
  <div className="summary"><div><small>Covered by 2+ teammates</small><b>{3+Number(n>=2)} of 5 modules</b></div><div><small>Current revision</small><code>{s.rev}</code></div></div>
  <article className="window pad">
   {n<=1&&<small className="study-label">● Study first</small>}
   <code>cart/pricing.py</code><p>Discount rules for orders</p><small>rev {s.rev} · current</small>
   <div className="line measure"><Meter ids={ids} expired={updated&&!n}/><Tag>{updated&&!n?'Re-check needed':['Needs attention','One person only','Covered','Covered','Everyone'][n]}</Tag></div>
   <p>{updated&&!n?'The code changed in 7d2e4b8. '+(k?k+' earlier result(s) on a1f3c9e expired.':'Everyone starts at 0/4 on the new revision.'):messages[n]}</p>
   {updated&&<p>Earlier results (a1f3c9e): <s>{k}</s>, expired</p>}
   <div className="actions"><Jump to="check">{updated?'Re-check this module':'Take the check'}</Jump></div>
   <div className="simulation"><small>Try the simulation</small><div className="actions">
    <button className="secondary" onClick={peer} disabled={['m2','m3','m4'].every(id=>ids.includes(id))}>Simulate a teammate passing</button>
    <button id="commit" className="secondary" onClick={()=>{if(!updated)commit()}} aria-disabled={updated}>{updated?'Code change applied · 7d2e4b8':'Simulate a code change'}</button>
   </div>{ids.some(id=>id!=='you')&&<small>Dashed ring = simulated teammate.</small>}</div>
  </article>
  <section className="sample-modules" aria-labelledby="sample-modules-title"><h2 id="sample-modules-title">Sample modules</h2>
  {samples.map(([file,desc,count])=><details className="row" key={file}><summary><code>cart/{file}.py</code><span>{desc}</span>{file==='queue'&&n>1&&<small className="study-label">● Study first</small>}<Meter ids={Array(count).fill('you')}/><span className="row-chevron" aria-hidden="true"/></summary><p>Practice is available for cart/pricing.py. In the planned version, questions come from the module's own code.</p></details>)}
  </section>
  <small>Only cart/pricing.py is playable. The other modules show sample coverage.</small>
  <p>Your team sees counts only. Names, answers and scores stay private to each person.</p>
 </section>
}
export function Sheet({s,close}:{s:State,close:()=>void}){const ref=useRef<HTMLDialogElement>(null)
 useEffect(()=>{const d=ref.current!;d.showModal();return ()=>d.close()},[])
 const k=s.passes[A].length
 return <dialog ref={ref} onKeyDown={event=>{
   if(event.key!=='Tab')return
   const controls=event.currentTarget.querySelectorAll<HTMLElement>('a[href],button:not(:disabled)')
   const first=controls[0],last=controls[controls.length-1]
   if(event.shiftKey && (document.activeElement===first || document.activeElement?.tagName==='H1')){event.preventDefault();last.focus()}
   else if(!event.shiftKey && document.activeElement===last){event.preventDefault();first.focus()}
 }} aria-modal="true" aria-labelledby="revision" onCancel={e=>{e.preventDefault();close()}}><Tag>Simulated</Tag><h1 id="revision">Revision 7d2e4b8</h1><p>Simulated commit by a teammate: “Bulk discount starts at 6 items”</p><code>cart/pricing.py · line 5</code><pre className="diff"><del>- BULK_MIN_QTY = 5</del><ins>+ BULK_MIN_QTY = 6</ins></pre><small>1 line changed. discount_pct and discounted_total were not touched.</small><h3>Same call, different answer</h3><code>discounted_total(12000, 5, True)</code><p>On a1f3c9e: 51000 → On 7d2e4b8: 54000</p><p>Five-item orders now cost 3000 more, because 5 &gt;= 6 is False.</p><h3>What this does to your team's results</h3><Meter ids={[]} expired/> <Tag>Expired</Tag><p>{k?k+' result(s) on a1f3c9e expired.':'No passed results existed yet, so everyone starts at 0/4 on the new revision.'}</p><p>Re-check questions are written for the new code, so old knowledge doesn't carry over by default.</p><div className="actions"><Jump to="check">Re-check cart/pricing.py</Jump><button className="secondary" onClick={close}>Close</button></div></dialog>}
