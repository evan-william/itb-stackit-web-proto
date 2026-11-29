import * as m from 'motion/react-m'
import {animate, useReducedMotion, useScroll, useInView} from 'motion/react'
import {useEffect, useRef} from 'react'

export function EvidenceNumber({text}:{text:string}) {
  const ref=useRef<HTMLElement>(null)
  const seen=useInView(ref,{once:true})
  const reduce=useReducedMotion()
  useEffect(()=>{
    if(!seen || reduce || !ref.current) return
    const amount=parseFloat(text), digits=text.includes('.')?2:0
    const suffix=text.replace(/^[\d.]+/,'')
    const run=animate(0,amount,{duration:1.2,ease:'easeOut',onUpdate(value){
      if(ref.current) ref.current.textContent=value.toFixed(digits)+suffix
    }})
    return ()=>run.stop()
  },[seen,reduce,text])
  return <strong className="stat" ref={ref} aria-label={text}>{text}</strong>
}

export function StepRail({children}:{children:React.ReactNode}){
  const ref=useRef<HTMLDivElement>(null)
  const {scrollYProgress}=useScroll({target:ref,offset:['start end','center center']})
  const reduce=useReducedMotion()
  return <div ref={ref} className="steps"><m.div aria-hidden="true" className="rail-line" style={{scaleX:reduce?1:scrollYProgress}}/>{children}</div>
}

export function PointTransfer({active}:{active:boolean}){
  const ref=useRef<HTMLSpanElement>(null)
  const reduce=useReducedMotion()
  useEffect(()=>{
    const token=ref.current,source=document.querySelector('.scoreball'),target=document.querySelector('.resultgrid .meter')
    if(!active||reduce||!token||!source||!target)return
    const a=source.getBoundingClientRect(), b=target.getBoundingClientRect()
    token.style.left=b.left+'px';token.style.top=b.top+'px'
    const animation=token.animate([
      {transform:'translate('+(a.left-b.left)+'px,'+(a.top-b.top)+'px)',opacity:1},
      {transform:'translate(0,0)',opacity:1,offset:.85},
      {transform:'translate(0,0)',opacity:0}
    ],{duration:700,easing:'cubic-bezier(.2,.8,.2,1)'})
    return ()=>animation.cancel()
  },[active,reduce])
  return <span ref={ref} className="point-transfer" aria-hidden="true">
    +1
    {active&&!reduce&&Array.from({length:24},(_,index)=>{
      const angle=index/24*Math.PI*2
      const distance=14+(index%5)*7
      return <m.i key={index} className="coverage-particle" initial={{x:0,y:0,opacity:0}}
        animate={{x:Math.cos(angle)*distance,y:Math.sin(angle)*distance,opacity:[0,1,0]}}
        transition={{delay:.43,duration:.27}}/>
    })}
  </span>
}
