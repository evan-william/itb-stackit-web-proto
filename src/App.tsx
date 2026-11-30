import {Navigation,AboutDialog,OpenAbout} from './components/Navigation'
import {useRef} from 'react'
import {Wallpaper} from './components/Cinema'
import {createContext,useEffect,useReducer,useState} from 'react'
import {MotionConfig} from 'motion/react'
import {useRoute,go} from './router'
import {A,B,State,Draft,restore,fresh,finish,change,key} from './domain/model'
import {Appear,BrandMark} from './components/Shared'
import Home from './pages/Home'
import Check from './pages/Check'
import Result from './pages/Result'
import {Team,Sheet} from './pages/Team'
export const DemoContext=createContext<State|null>(null)
export default function App(){
 const [s,set]=useReducer((_:State,next:State)=>next,undefined,restore),page=useRoute()
 const [toast,notify]=useState(''),[about,setAbout]=useState(false)
 const opener=useRef<HTMLButtonElement|null>(null)
 const openAbout:OpenAbout=event=>{opener.current=event.currentTarget;setAbout(true)}
 function closeAbout(){setAbout(false);requestAnimationFrame(()=>opener.current?.focus())}
 function reset(){set(fresh());go('team',true);notify('Sample project restarted. Back to revision a1f3c9e at 0/4.')}
 useEffect(()=>{try{if(JSON.stringify(s)===JSON.stringify(fresh()))localStorage.removeItem(key);else localStorage.setItem(key,JSON.stringify(s))}catch{}},[s])
 useEffect(()=>{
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
  }
  window.addEventListener('scroll',onScroll,{passive:true})
  return ()=>{
   window.removeEventListener('scroll',onScroll)
   window.clearTimeout(settleTimer)
   finishScroll()
  }
 },[])
 useEffect(()=>{if(!toast)return;const t=setTimeout(()=>notify(''),3500);return ()=>clearTimeout(t)},[toast])
 useEffect(()=>{if(!location.hash||!['','team','check','result','change'].includes(page))go('',true);else if(page==='result'&&!s.result||page==='change'&&s.rev===A)go('team',true)
 window.scrollTo(0,0);const h=document.querySelector<HTMLElement>(page==='change'?'dialog h1':'main h1');h?.setAttribute('tabindex','-1');h?.focus({preventScroll:true})},[page])
 function peer(){const ids=s.passes[s.rev],next=['m2','m3','m4'].find(id=>!ids.includes(id));if(next){set({...s,passes:{...s.passes,[s.rev]:[...ids,next]}});notify('Simulated: another teammate passed. Team coverage is now '+(ids.length+1)+'/4.')}}
 return <MotionConfig reducedMotion="user"><DemoContext.Provider value={s}><a className="skip" href="#main" onClick={e=>{e.preventDefault();document.querySelector<HTMLElement>('main')?.focus()}}>Skip to content</a><Navigation page={page}/>{page&&<div className="app-wall"><Wallpaper/></div>}<main id="main" className={page?"application-flow":undefined} tabIndex={-1}><Appear key={page}>{page==='team'||page==='change'?<Team s={s} restart={reset} openAbout={openAbout} peer={peer} commit={()=>{set(change(s));go('change')}}/>:page==='check'?<Check s={s} edit={(p:Partial<Draft>)=>set({...s,draft:{...s.draft,...p}})} submit={()=>{set(finish(s));go('result',true)}}/>:page==='result'&&s.result?<Result s={s}/>:<Home s={s} openAbout={openAbout}/>}</Appear></main>{page==='change'&&s.rev===B&&<Sheet s={s} close={()=>{go('team',true);setTimeout(()=>document.querySelector<HTMLElement>('#commit')?.focus(),20)}}/>}{page!=='check'&&<footer className="site-footer" data-header="dark"><div className="footer-inner">
  <div className="footer-credit"><BrandMark/><small>© Explain-Back 2026 <span>· Code rehearsal for teams</span></small></div>
  <button className="text footer-top" onClick={()=>{
   const heading=document.querySelector<HTMLElement>('main h1')
   heading?.focus({preventScroll:true})
   window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
  }}><span className="footer-top-label">Back to top</span><span className="footer-arrow" aria-hidden="true">↑</span></button>
 </div></footer>}{about&&<AboutDialog close={closeAbout}/>}<div role="status" className="toast">{toast}</div></DemoContext.Provider></MotionConfig>
}
