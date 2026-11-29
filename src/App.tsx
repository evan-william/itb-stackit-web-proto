import {Wallpaper} from './components/Cinema'
import {createContext,useEffect,useReducer,useState} from 'react'
import {MotionConfig} from 'motion/react'
import {useRoute,go} from './router'
import {A,B,State,Draft,restore,fresh,finish,change,key} from './domain/model'
import {Appear,Echo} from './components/Shared'
import Home from './pages/Home'
import Check from './pages/Check'
import Result from './pages/Result'
import {Team,Sheet} from './pages/Team'
export const DemoContext=createContext<State|null>(null)
export default function App(){
 const [s,set]=useReducer((_:State,next:State)=>next,undefined,restore),page=useRoute()
 useEffect(()=>{
   const media=matchMedia('(min-width:1100px) and (pointer:fine) and (prefers-reduced-motion:no-preference)')
   if(page || !media.matches)return
   let alive=true
   let lenis:import('lenis').default|undefined
   void import('lenis').then(({default:Lenis})=>{
    if(alive&&media.matches)lenis=new Lenis({autoRaf:true})
   }).catch(()=>{ /* Native scrolling remains available if the enhancement fails. */ })
   return ()=>{alive=false;lenis?.destroy()}
 },[page])
 const [toast,notify]=useState(''),[scrolled,scroll]=useState(false)
 function reset(){set(fresh());go('',true);notify('Session reset. Back to revision a1f3c9e at 0/4.')}
 useEffect(()=>{try{if(JSON.stringify(s)===JSON.stringify(fresh()))localStorage.removeItem(key);else localStorage.setItem(key,JSON.stringify(s))}catch{}},[s])
 useEffect(()=>{
  let wasScrolled=window.scrollY>8
  let settleTimer:number|undefined
  const root=document.documentElement
  function finishScroll(){
   root.removeAttribute('data-scrolling')
   settleTimer=undefined
  }
  function onScroll(){
   if(settleTimer===undefined)root.setAttribute('data-scrolling','')
   window.clearTimeout(settleTimer)
   settleTimer=window.setTimeout(finishScroll,160)
   const next=window.scrollY>8
   if(next!==wasScrolled){
    wasScrolled=next
    scroll(next)
   }
  }
  window.addEventListener('scroll',onScroll,{passive:true})
  window.addEventListener('demo-reset',reset)
  return ()=>{
   window.removeEventListener('scroll',onScroll)
   window.removeEventListener('demo-reset',reset)
   window.clearTimeout(settleTimer)
   finishScroll()
  }
 },[])
 useEffect(()=>{if(!toast)return;const t=setTimeout(()=>notify(''),3500);return ()=>clearTimeout(t)},[toast])
 useEffect(()=>{if(!location.hash||!['','team','check','result','change'].includes(page))go('',true);else if(page==='result'&&!s.result||page==='change'&&s.rev===A)go('team',true)
 window.scrollTo(0,0);const h=document.querySelector<HTMLElement>(page==='change'?'dialog h1':'main h1');h?.setAttribute('tabindex','-1');h?.focus({preventScroll:true})},[page])
 function peer(){const ids=s.passes[s.rev],next=['m2','m3','m4'].find(id=>!ids.includes(id));if(next){set({...s,passes:{...s.passes,[s.rev]:[...ids,next]}});notify('Simulated: another teammate passed. Team coverage is now '+(ids.length+1)+'/4.')}}
 function how(){
  const story=document.getElementById('how')
  if(story){story.scrollIntoView();return}
  go('')
  setTimeout(()=>document.getElementById('how')?.scrollIntoView(),40)
 }
 return <MotionConfig reducedMotion="user"><DemoContext.Provider value={s}><a className="skip" href="#main" onClick={e=>{e.preventDefault();document.querySelector<HTMLElement>('main')?.focus()}}>Skip to content</a><header className={(page?'app-top ':'home-top ')+'top '+(scrolled?'frost':'')}><a className="brand" href="#/"><Echo/>Explain-Back</a><nav><button className="text" onClick={how}>How it works</button><a href="#/team">Sample project</a></nav><aside><small className="tag">Demo · synthetic data</small><button className="text" onClick={reset}>Reset demo</button></aside></header>{page&&<div className="app-wall"><Wallpaper/></div>}<main id="main" tabIndex={-1}><Appear key={page}>{page==='team'||page==='change'?<Team s={s} peer={peer} commit={()=>{set(change(s));go('change')}}/>:page==='check'?<Check s={s} edit={(p:Partial<Draft>)=>set({...s,draft:{...s.draft,...p}})} submit={()=>{set(finish(s));go('result',true)}}/>:page==='result'&&s.result?<Result s={s}/>:<Home s={s}/>}</Appear></main>{page==='change'&&s.rev===B&&<Sheet s={s} close={()=>{go('team',true);setTimeout(()=>document.querySelector<HTMLElement>('#commit')?.focus(),20)}}/>}{page!=='check'&&<footer>Team Larper · STACK 2026 · Case 1: Smarter Campus and Learning <small>Prototype with synthetic data. Built with AI assistance; see README.</small></footer>}<div role="status" className="toast">{toast}</div></DemoContext.Provider></MotionConfig>
}
