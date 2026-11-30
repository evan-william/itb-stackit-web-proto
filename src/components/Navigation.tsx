import {useEffect,useRef,useState} from 'react'
import {BrandMark} from './Shared'

export function Navigation({page}:{page:string}){
 const bar=useRef<HTMLElement>(null)
 const [scrolled,setScrolled]=useState(false),[hidden,setHidden]=useState(false),[active,setActive]=useState(''),[dark,setDark]=useState(false)
 useEffect(()=>{
  const mobile=matchMedia('(max-width:699px)')
  let previous=Math.max(0,scrollY),isHidden=false,isScrolled=previous>=8
  setHidden(false);setScrolled(isScrolled);setActive('');setDark(false)
  const onScroll=()=>{
   const current=Math.max(0,scrollY),offset=current-previous
   const next=mobile.matches&&(!page||page==='team')&&current>=80&&offset!==0?offset>0:current<80?false:isHidden
   if(next!==isHidden){isHidden=next;setHidden(next)}
   if((current>=8)!==isScrolled){isScrolled=current>=8;setScrolled(isScrolled)}
   previous=current
  }
  const reveal=()=>{isHidden=false;setHidden(false)}
  window.addEventListener('scroll',onScroll,{passive:true})
  window.addEventListener('reveal-navigation',reveal)
  const targets=Array.from(document.querySelectorAll<HTMLElement>('[data-header]'))
  let observer:IntersectionObserver|undefined
  const observe=()=>{
   observer?.disconnect()
   const line=bar.current?.offsetHeight||56
   observer=new IntersectionObserver(()=>{
    const marker=targets.find(el=>{const bounds=el.getBoundingClientRect();return bounds.top<=line+2&&bounds.bottom>line})
    setDark(marker?.dataset.header==='dark')
    setActive(marker?.id||'')
   },{rootMargin:`-${line}px 0px -${Math.max(0,innerHeight-line-2)}px 0px`})
   targets.forEach(el=>observer?.observe(el))
  }
  observe()
  window.addEventListener('resize',observe)
  return ()=>{
   window.removeEventListener('scroll',onScroll)
   window.removeEventListener('resize',observe)
   window.removeEventListener('reveal-navigation',reveal)
   observer?.disconnect()
  }
 },[page])
 function jump(section:string){
  setHidden(false)
  document.getElementById(section)?.scrollIntoView({block:'start'})
  window.dispatchEvent(new Event('reveal-navigation'))
  requestAnimationFrame(()=>window.dispatchEvent(new Event('reveal-navigation')))
 }
 return <header ref={bar} className="navigation" data-route={page||'home'} data-scrolled={scrolled} data-hidden={hidden} data-theme={dark?'dark':'light'}>
  <div className="navigation-identity"><a className="brand" href="#/"><BrandMark/>Explain-Back</a>{page&&<a className="project-name" href="#/team">Kampus Cart</a>}</div>
  {!page&&<nav aria-label="Explore Explain-Back">
   <button className="text" aria-current={active==='how'?'location':undefined} onClick={()=>jump('how')}>How it works</button>
   <button className="text" aria-current={active==='evidence'?'location':undefined} onClick={()=>jump('evidence')}>Evidence</button>
   <a href="#/team">Sample project</a>
  </nav>}
  <div className="navigation-action">{!page?<a className="btn navigation-try" href="#/check"><span className="wide-label">Try a question</span><span className="short-label">Try it</span></a>:page==='team'?<a href="#/">Overview</a>:<a href="#/team">Team coverage</a>}</div>
 </header>
}

export function AboutDialog({close}:{close:()=>void}){
 const ref=useRef<HTMLDialogElement>(null)
 useEffect(()=>{const dialog=ref.current!;dialog.showModal();return ()=>dialog.close()},[])
 return <dialog ref={ref} aria-modal="true" aria-labelledby="about-title" onCancel={e=>{e.preventDefault();close()}} onKeyDown={e=>{if(e.key==='Tab')e.preventDefault()}}>
  <h2 id="about-title">About this demo</h2>
  <p>Explain-Back is a prototype. The Kampus Cart repository, its four teammates, and four of its five modules are a sample project built for this demo.</p>
  <p>Live in your browser: answering, scoring, predictions, flags, once-per-person counting, and expiry when a revision changes.</p>
  <p>Simulated: a second teammate passing, the commit that changes BULK_MIN_QTY, and coverage for the other modules.</p>
  <p>Planned: connecting a real Python repository (up to eight modules), Gemini-written questions, Pyodide-verified outputs, Firebase sync, and a pilot with UKWMS teams.</p>
  <p>To start over, open Sample project and choose Restart sample project.</p>
  <p className="about-credit">Team Larper · STACK 2026 · Case 1: Smarter Campus and Learning. The prototype uses synthetic sample data and was built with AI assistance.</p>
  <div className="actions"><button className="secondary" onClick={close}>Got it</button></div>
 </dialog>
}
export type OpenAbout=(event:React.MouseEvent<HTMLButtonElement>)=>void
