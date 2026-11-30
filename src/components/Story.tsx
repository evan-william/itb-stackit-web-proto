import {useRef,useState,useSyncExternalStore} from 'react'
import {useInView,useMotionValueEvent,useScroll} from 'motion/react'
import {A,B} from '../domain/model'
import {Code,Meter} from './Shared'

const scenes=[
 {title:'Predict',headline:'“I think I’ll get two right.”',copy:'Before seeing the questions, you make a private guess. At the end, you’ll see how close you were.',mode:'Before the check',color:'violet'},
 {title:'Answer alone',headline:'“What will this return?”',copy:'Follow the highlighted line and pick an answer. This is the first of three questions.',mode:'Question 1 of 3',color:'blue'},
 {title:'See why',headline:'“Ah, both discounts apply.”',copy:'The review shows exactly where the number comes from. Your actual score was one higher than your guess.',mode:'Private review',color:'mint'},
 {title:'Share a count',headline:'One more person can explain it.',copy:'Your pass adds one to module coverage. Your name, answers, and score stay in your own view.',mode:'After passing',color:'blue'},
 {title:'Expire on change',headline:'One line changes the answer.',copy:'The bulk discount now starts at six items. The old pass expires, so the team checks the new revision.',mode:'After a code change',color:'coral'},
] as const

function Predict(){
 return <div className="scene-predict">
  <div className="scene-scale-label">How many will you get right?</div>
  <div className="scene-scale" aria-label="Prediction: 2 out of 3">
   <div className="scene-scale-track" aria-hidden="true"><i/><b/></div>
   <div className="scene-scale-ticks">{[0,1,2,3].map(n=><span key={n} data-target={n===2}>{n}</span>)}</div>
  </div>
  <div className="scene-prediction"><strong>2<span>/3</span></strong><span className="scene-caption">Prediction saved privately</span></div>
 </div>
}

function Answer(){
 return <div className="scene-answer">
  <div className="scene-call"><span>Run this in your head</span><code>discounted_total(12000, 5, True)</code></div>
  <div className="walk-editor"><Code rev={A} range={[20,20]} excerpt/></div>
  <div className="scene-trace" aria-hidden="true"><i/>↓</div>
  <div className="scene-choices" aria-label="Answer choices">{[54000,51000,57000,60000].map(value=><span key={value} data-selected={value===51000}>{value}{value===51000&&<b aria-label="Selected">✓</b>}</span>)}</div>
 </div>
}

function Review(){
 return <div className="scene-review">
  <div className="scene-math" aria-label="60000 minus 9000 equals 51000">
   <div><span>Subtotal</span><strong>60000</strong><small>12000 × 5</small></div><b aria-hidden="true">−</b>
   <div><span>Discount</span><strong>9000</strong><small>10% member + 5% bulk</small></div><b aria-hidden="true">=</b>
   <div className="scene-total"><span>Correct answer</span><strong>51000</strong><small>✓ Matches your choice</small></div>
  </div>
  <div className="scene-score"><span>Predicted <b>2/3</b></span><i aria-hidden="true">→</i><span>Actual <b>3/3</b></span></div>
 </div>
}

function Coverage(){
 return <div className="scene-coverage">
  <div className="scene-private"><span>Your private result</span><strong>3/3</strong><small>✓ Passed</small><em>Name · Answers · Score</em></div>
  <div className="scene-transfer"><span>Only +1</span><div aria-hidden="true"><i/></div></div>
  <div className="scene-team"><span>Team coverage</span><div className="scene-meter"><Meter ids={['you']}/><span className="scene-count-before" aria-hidden="true"><Meter ids={[]}/></span></div><small>cart/pricing.py</small></div>
 </div>
}

function Revision(){
 return <div className="scene-revision">
  <div className="scene-diff"><span>Line 5 · Bulk threshold</span><pre><del>− BULK_MIN_QTY = 5</del><ins>+ BULK_MIN_QTY = 6</ins></pre></div>
  <div className="scene-versions">
   <div className="scene-prior"><span>{A} · Previous</span><strong>51000</strong><small>1/4 · Expired</small></div>
   <b aria-hidden="true">→</b>
   <div className="scene-next"><span>{B} · New</span><strong>54000</strong><small>0/4 · Re-check needed</small></div>
  </div>
 </div>
}

const visuals=[Predict,Answer,Review,Coverage,Revision]

function Frame({index}:{index:number}){
 const scene=scenes[index],Visual=visuals[index]
 const ref=useRef<HTMLElement>(null),[replay,setReplay]=useState(0)
 const visible=useInView(ref,{once:true,amount:.3})
 return <article ref={ref} className="story-window walk-frame" data-accent={scene.color} data-visible={visible}>
  <header><code>cart/pricing.py</code><span className="walk-mode">{scene.mode}</span></header>
  <div className="walk-content">
   <div className="walk-description"><h3>{scene.title}</h3><p className="scene-headline">{scene.headline}</p><p className="scene-copy">{scene.copy}</p></div>
   <div className="walk-visual" key={replay}><Visual/><div className="scene-progress" aria-hidden="true"/></div>
  </div>
  <button className="text scene-replay" type="button" onClick={()=>setReplay(n=>n+1)}><span aria-hidden="true">↻</span> Replay scene</button>
 </article>
}

const query='(min-width:1100px) and (min-height:650px) and (prefers-reduced-motion:no-preference)'
const isPinned=()=>matchMedia(query).matches
function subscribe(onChange:()=>void){
 const layout=matchMedia(query)
 layout.addEventListener('change',onChange)
 return ()=>layout.removeEventListener('change',onChange)
}

export function Story(){
 const pinned=useSyncExternalStore(subscribe,isPinned)
 if(pinned)return <PinnedStory/>
 return <section id="how" className="story walkthrough" data-layout="stacked" data-header="dark">
  <div className="walk-intro"><h2>One session, five moments.</h2><p>A sample check, from your first guess to the next code revision.</p></div>
  <div className="stacked">{scenes.map((scene,index)=><Frame key={scene.title} index={index}/>)}</div>
 </section>
}

function PinnedStory(){
 const ref=useRef<HTMLElement>(null),[index,setIndex]=useState(0),current=useRef(0)
 const {scrollYProgress}=useScroll({target:ref,offset:['start start','end end']})
 useMotionValueEvent(scrollYProgress,'change',value=>{
  const next=Math.min(scenes.length-1,Math.floor(Math.max(0,value)*scenes.length))
  if(next!==current.current){current.current=next;setIndex(next)}
 })
 function seek(value:number){
  const section=ref.current!
  const distance=section.offsetHeight-window.innerHeight
  window.scrollTo({top:window.scrollY+section.getBoundingClientRect().top+distance*(value+.18)/scenes.length})
 }
 return <section ref={ref} id="how" className="story walkthrough" data-layout="pinned" data-header="dark">
  <div className="walk-intro"><h2>One session, five moments.</h2><p>A sample check, from your first guess to the next code revision.</p></div>
  <div className="pin"><div className="walk-layout">
   <nav className="walk-nav" aria-label="Walkthrough steps">{scenes.map((scene,i)=><button type="button" key={scene.title} aria-current={i===index?'step':undefined} onClick={()=>seek(i)}><span aria-hidden="true">0{i+1}</span>{scene.title}</button>)}</nav>
   <div className="walk-stage"><div className="single" key={index}><Frame index={index}/></div>
    <div className="walk-controls"><span aria-label={`Step ${index+1} of ${scenes.length}`}><b>0{index+1}</b> / 0{scenes.length}</span><div><button type="button" aria-label="Previous step" disabled={index===0} onClick={()=>seek(index-1)}>←</button><button type="button" aria-label="Next step" disabled={index===scenes.length-1} onClick={()=>seek(index+1)}>→</button></div></div>
   </div>
  </div></div>
 </section>
}
