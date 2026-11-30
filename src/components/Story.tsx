import {useRef,useState,useSyncExternalStore} from 'react'
import {useInView,useMotionValueEvent,useScroll} from 'motion/react'
import {A,B} from '../domain/model'
import {Code,Meter} from './Shared'

const scenes=[
 {title:'Predict',copy:'Set a baseline before you read the questions. You’ll compare it with your result at the end.',mode:'Private prediction',color:'violet'},
 {title:'Answer alone',copy:'Trace the code and choose what it returns. Each answer stays private.',mode:'Closed-book question',color:'blue'},
 {title:'See why',copy:'Check the reasoning against the code, then compare your score with your prediction.',mode:'Private review',color:'mint'},
 {title:'Share a count',copy:'Passing adds one person to module coverage. The team dashboard shows only the total.',mode:'Team coverage',color:'blue'},
 {title:'Expire on change',copy:'An answer belongs to a revision. When the code changes, the updated module needs a fresh check.',mode:'Revision history',color:'coral'},
] as const

function Predict(){
 return <div className="walk-predict">
  <div className="walk-prediction"><span>Your prediction</span><strong>2<span>/3</span></strong><small>Two correct answers</small></div>
  <div className="walk-scale">{['None','One','Two','All three'].map((label,index)=><div key={label} className={index===2?'is-selected':''} style={{'--step':index} as React.CSSProperties}><b>{index}</b><span>{label}</span>{index===2&&<span className="walk-check" aria-label="Selected">✓</span>}</div>)}</div>
  <div className="walk-footnote"><span className="walk-dot" aria-hidden="true"/>Saved privately until the results are ready.</div>
 </div>
}

function Answer(){
 return <div className="walk-split walk-answer">
  <div className="walk-editor"><small>Lines 17–20</small><Code rev={A} range={[20,20]} excerpt/></div>
  <div className="walk-question"><small>Question 1 of 3</small><h4>What does this print?</h4><code>discounted_total(12000, 5, True)</code>
   <ol className="walk-options">{[54000,51000,57000,60000].map((value,index)=><li key={value} className={value===51000?'is-selected':''}><span>{'ABCD'[index]}</span><b>{value}</b>{value===51000&&<span className="walk-check" aria-label="Selected">✓</span>}</li>)}</ol>
  </div>
 </div>
}

function Review(){
 return <div className="walk-split walk-review">
  <div className="walk-score"><div className="walk-score-ring"><strong>3<span>/3</span></strong></div><b>One better than predicted</b><small>Predicted 2 · Actual 3</small></div>
  <div className="walk-reason"><small className="walk-positive">✓ Correct · Question 1</small><h4>Both discounts apply.</h4><dl>
    <div><dt>Subtotal · 12000 × 5</dt><dd>60000</dd></div>
    <div><dt>Member 10% + bulk 5%</dt><dd>−9000</dd></div>
    <div className="walk-total"><dt>Return value</dt><dd>51000</dd></div>
   </dl></div>
 </div>
}

function Coverage(){
 return <div className="walk-split walk-coverage">
  <div className="walk-private"><small>Private result</small><div><strong>3/3</strong><span className="walk-positive">Passed</span></div><dl>{['Name','Answers','Score'].map(label=><div key={label}><dt>{label}</dt><dd aria-label="Private"><i aria-hidden="true"/></dd></div>)}</dl></div>
  <div className="walk-team"><small>Visible to the team</small><code>cart/pricing.py</code><Meter ids={['you']}/><div className="walk-bars" aria-hidden="true">{[0,1,2,3].map(i=><i key={i}/>)}</div><p>One teammate can explain this module.</p></div>
 </div>
}

function Revision(){
 return <div className="walk-revision">
  <div className="walk-diff"><small>Line 5 · Minimum bulk quantity</small><pre><del>− BULK_MIN_QTY = 5</del><ins>+ BULK_MIN_QTY = 6</ins></pre></div>
  <div className="walk-revision-values">
   <div><small>Revision {A}</small><strong>51000</strong><span>1/4 coverage</span></div>
   <span className="walk-arrow" aria-hidden="true">→</span>
   <div><small>Revision {B}</small><strong>54000</strong><span className="walk-expired">0/4 · Re-check needed</span></div>
  </div>
 </div>
}

const visuals=[Predict,Answer,Review,Coverage,Revision]

function Frame({index,stacked=false}:{index:number,stacked?:boolean}){
 const scene=scenes[index],Visual=visuals[index]
 const ref=useRef<HTMLElement>(null)
 const visible=useInView(ref,{once:true,amount:.25})
 return <article ref={stacked?ref:undefined} className="story-window walk-frame" data-accent={scene.color} data-visible={!stacked||visible}>
  <header><span className="traffic" aria-hidden="true"><i/><i/><i/></span><code>cart/pricing.py</code><span className="walk-mode">{scene.mode}</span></header>
  <div className="walk-content">
   <div className="walk-description"><h3>{scene.title}</h3><p>{scene.copy}</p></div>
   <div className="walk-visual"><Visual/></div>
  </div>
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
  <div className="stacked">{scenes.map((scene,index)=><Frame key={scene.title} index={index} stacked/>)}</div>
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
