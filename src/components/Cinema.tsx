import type {OpenAbout} from './Navigation'
import * as m from 'motion/react-m'
import {useEffect,useRef,useState,useId,useSyncExternalStore} from 'react'
import {useInView,useReducedMotion,useScroll,useMotionValueEvent} from 'motion/react'
import {Code,Meter,Actions,Tag} from './Shared'
import {A,State} from '../domain/model'

export function Wallpaper(){
 const ref=useRef<HTMLDivElement>(null),visible=useInView(ref),id=useId().replace(/:/g,'')
 return <div ref={ref} aria-hidden="true" className={'wallpaper '+(visible?'running':'')}><div className="mesh">{['blue','violet','peach','sky'].map(c=><i className={c} key={c}/>)}</div>
 <svg className="wave" viewBox="0 0 1600 700" preserveAspectRatio="none"><defs><linearGradient id={id} x1="0" y1=".3" x2="1" y2=".8" gradientUnits="objectBoundingBox"><stop stopColor="#9da7fb"/><stop offset=".32" stopColor="#e7c3fb"/><stop offset=".51" stopColor="#fff1dc"/><stop offset=".69" stopColor="#ffbead"/><stop offset="1" stopColor="#96cafa"/></linearGradient></defs><path fill={'url(#'+id+')'} d="M-160 530C130 490 295 90 532 235S776 660 1100 316 1450 75 1780 223L1780 760H-160Z"/>{Array.from({length:38},(_,i)=><path key={i} fill="none" stroke="white" opacity={.4-i*.008} strokeWidth={i===0?3:1} d={'M-160 '+(530+i*4)+'C130 '+(490+i*3)+' 295 '+(90+i*5)+' 532 '+(235+i*4)+'S776 '+(660-i*2)+' 1100 '+(316+i*2)+' 1450 '+(75+i*5)+' 1780 '+(223+i*5)}/>)}</svg><i className="grain"/><i className="shine"/></div>
}
export function CinemaHero({s,openAbout}:{s:State,openAbout:OpenAbout}){
 const [replay,setReplay]=useState(0),ref=useRef<HTMLElement>(null),reduce=useReducedMotion(),ids=s.passes[s.rev]
 const pointer=useRef({frame:0,x:0,y:0})
 useEffect(()=>()=>cancelAnimationFrame(pointer.current.frame),[])
 function move(event:React.PointerEvent<HTMLElement>){
   if(reduce||event.pointerType!=='mouse'||!matchMedia('(hover:hover) and (pointer:fine)').matches)return
   const pending=pointer.current
   pending.x=event.clientX
   pending.y=event.clientY
   if(pending.frame)return
   pending.frame=requestAnimationFrame(()=>{
     pending.frame=0
     const hero=ref.current
     if(!hero)return
     const bounds=hero.getBoundingClientRect()
     hero.style.setProperty('--x',String((pending.x-bounds.left)/bounds.width-.5))
     hero.style.setProperty('--y',String((pending.y-bounds.top)/bounds.height-.5))
   })
 }
 function resetPointer(){
   cancelAnimationFrame(pointer.current.frame)
   pointer.current.frame=0
   ref.current?.style.setProperty('--x','0')
   ref.current?.style.setProperty('--y','0')
 }
 return <section className="cinema hero" data-header="light" ref={ref} onPointerMove={move} onPointerLeave={resetPointer}><Wallpaper/>
 <div className="lead"><h1>{'Know who can explain your code before demo day.'.split(' ').map((word,i)=><span key={i} style={{animationDelay:i*45+'ms'}}>{word==='explain'?<mark>{word}</mark>:word}{' '}</span>)}</h1><p>Rehearse the graded demo before it happens. Each teammate answers questions about your real code, privately. The team sees one thing: how many people can explain each module.</p><Actions/>
 <div className="hero-meta"><small>No sign-up · Runs in your browser · About 3 minutes</small><button className="text about-trigger" onClick={openAbout}>What's live vs. simulated</button></div></div>
 <div className="theatre" key={replay}><div className="window stage"><header><span className="traffic" aria-hidden="true"><i/><i/><i/></span><div className="stage-file"><code>cart/pricing.py</code><Tag>{'rev '+s.rev}</Tag></div><small className="scene-label">Illustrated scene</small><button className="text replay" onClick={()=>setReplay(replay+1)}>↻ Replay scene</button></header><div className="stagegrid"><div className="editor-preview"><Code rev={s.rev} range={[20,20]} excerpt/><small className="line-note"><span>Line 20</span> Where the total is calculated</small></div><div className="lecturer"><small>Lecturer asks</small><blockquote>“Why does this return {s.rev===A?'51000':'54000'} for five items?”</blockquote><div className="people">{['?','?','…','?'].map((v,i)=><i key={i}>{v}</i>)}</div><small>Pointing at one of four teammates</small></div></div></div>
 <aside className="count coverage-chip"><Meter ids={ids}/><small>can explain this module</small></aside>
 </div></section>
}
const titles=['Predict','Answer alone','See why','Share a count','Expire on change']
const copy=['Guess your score before you answer. The gap is the point.','Read the real code. Answer closed-book, no AI.','Your result is private, with the reasoning behind each answer.','Your team sees how many people passed. Never who.',"When a module’s code changes, old results expire and a re-check is requested."]
function Frame({i}:{i:number}){return <article className="story-window"><header><span className="traffic"><i/><i/><i/></span><code>cart/pricing.py</code></header><div className="story-body"><div className="story-description"><h3>{titles[i]}</h3><p>{copy[i]}</p></div><div className="story-visual">{[
 <div className="story-chips">{[0,1,2,3].map(n=><b key={n} className={n===2?'chosen':''}>{n}</b>)}</div>,
 <div className="story-q"><Code rev={A} range={[17,20]} excerpt startLine={8}/><div><Tag>Closed-book · no AI</Tag><h4>What does this print?</h4><code>discounted_total(12000, 5, True)</code>{['54000','51000','57000','60000'].map(v=><div className="story-opt" key={v}>{v}</div>)}</div></div>,
 <><div className="track">{[0,1,2,3].map(n=><i key={n} className={n===2?'pred':n===3?'actual':''}>{n}</i>)}</div><p>Predicted 2 · Actual 3</p><code>Subtotal 60000<br/>Discount 15%<br/>Total 51000</code></>,
 <><div className="people">{['?','?','…','?'].map((v,j)=><i key={j}>{v}</i>)}</div><Meter ids={['you']}/><div className="privacy-preview"><b>♧ Private to each person</b>{['Names','Answers','Scores'].map(label=><span key={label}>{label}<i aria-hidden="true"/></span>)}</div></>,
 <><pre className="diff"><del>− BULK_MIN_QTY = 5</del><ins>+ BULK_MIN_QTY = 6</ins></pre><strong className="output-change">51000 → 54000</strong><div className="expiry"><Meter ids={[]} expired/><Tag>Expired</Tag></div><p>Re-check requested for cart/pricing.py</p></>
 ][i]}</div></div></article>}
const storyQuery='(min-width:1100px) and (prefers-reduced-motion:no-preference)'
const isPinned=()=>matchMedia(storyQuery).matches
function subscribeToStoryLayout(onChange:()=>void){
 const query=matchMedia(storyQuery)
 query.addEventListener('change',onChange)
 return ()=>query.removeEventListener('change',onChange)
}
export function Story(){
 const pinned=useSyncExternalStore(subscribeToStoryLayout,isPinned)
 if(pinned)return <PinnedStory/>
 return <section id="how" className="story" data-header="dark"><div className="pin"><div className="story-light"/><h2>One session, five moments.</h2><div className="story-layout"><div className="stacked">{titles.map((title,index)=><Frame key={title} i={index}/>)}</div></div></div></section>
}
function PinnedStory(){
 const ref=useRef<HTMLElement>(null),[index,set]=useState(0),reduce=useReducedMotion()
 const currentScene=useRef(0)
 const {scrollYProgress}=useScroll({target:ref,offset:['start start','end end']})
 useMotionValueEvent(scrollYProgress,'change',value=>{
   const next=Math.min(4,Math.max(0,Math.floor(value*5)))
   if(next!==currentScene.current){
     currentScene.current=next
     set(next)
   }
 })
 return <section ref={ref} id="how" className="story" data-header="dark"><h2>One session, five moments.</h2><div className="pin"><div className="story-light"/><div className="story-layout"><nav>{titles.map((t,i)=><button key={t} aria-current={i===index?'step':undefined} onClick={()=>{const el=ref.current!;window.scrollTo({top:window.scrollY+el.getBoundingClientRect().top+(el.offsetHeight-window.innerHeight)*(i+.18)/5})}}>{t}</button>)}</nav><div className="single" key={index}><Frame i={index}/></div></div></div></section>
}
export function DataArt({index}:{index:number}){return <m.div initial="hidden" whileInView="show" viewport={{once:true,amount:.4}} className="data-art" aria-hidden="true">{index===0?<div className="matrix">{Array.from({length:100},(_,i)=><m.i key={i} variants={{hidden:{opacity:.15},show:{opacity:i<96?1:.12,transition:{delay:i*.006}}}}/>)}</div>:index===1?<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill="none" stroke="#e7e6f5" strokeWidth="9"/><m.circle cx="50" cy="50" r="42" fill="none" stroke="#795ae1" strokeWidth="9" transform="rotate(-90 50 50)" variants={{hidden:{pathLength:0},show:{pathLength:.95,transition:{duration:.9}}}}/></svg>:<div className="bars">{[100,83].map(v=><m.i key={v} style={{width:v+'%'}} variants={{hidden:{scaleX:0},show:{scaleX:1}}}>{v}</m.i>)}</div>}</m.div>}
