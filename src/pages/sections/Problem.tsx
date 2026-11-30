import {useEffect,useRef,useState} from 'react'
import {exposureChance,pickTeammate} from '../../domain/examples'
import {useStillMotion} from '../../motionPolicy'

const statuses=[
 'Nobody can explain this yet. Pick one person to study it and take the check first.',
 "Only one person can explain this. If the lecturer asks someone else, you're exposed.",
 'Covered. Two teammates can explain this.',
 'Covered. Three teammates can explain this.',
 'Everyone can explain this.'
]
export default function Problem(){
 const [covered,setCovered]=useState(1),[seat,setSeat]=useState(-1),[running,setRunning]=useState(false)
 const [result,setResult]=useState(''),[answered,setAnswered]=useState(0),[exposed,setExposed]=useState(0)
 const still=useStillMotion(),timers=useRef<number[]>([])
 useEffect(()=>()=>timers.current.forEach(clearTimeout),[])
 function point(){
  if(running)return
  const selected=pickTeammate()
  function finish(){
   setSeat(selected);setRunning(false)
   if(selected<covered){setAnswered(n=>n+1);setResult('Answered.')}
   else{setExposed(n=>n+1);setResult('Exposed.')}
  }
  setResult('')
  if(still){finish();return}
  setRunning(true);setSeat((selected+1)%4)
  timers.current=[window.setTimeout(()=>setSeat((selected+2)%4),110),window.setTimeout(()=>setSeat((selected+3)%4),220),window.setTimeout(finish,330)]
 }
 return <div className="editorial problem-grid">
  <div><small>The problem</small><h2>Only one person knows this.</h2><p>A lecturer points at one teammate and asks why a function returns that number. Whether that teammate can answer depends on how many people understand the module, not on how well the project runs.</p></div>
  <article className="exp-panel">
   <fieldset className="segments" disabled={running}><legend>Teammates who can explain this module</legend>{[0,1,2,3,4].map(n=><label key={n}><input type="radio" name="explainers" checked={covered===n} onChange={()=>{setCovered(n);setSeat(-1);setResult('')}}/>{n}</label>)}</fieldset>
   <small>Explain-Back marks a module Covered at two or more.</small>
   <div className="classroom" aria-label={covered+' of four teammates can explain'}>{[0,1,2,3].map(n=><span className={n<covered?'understands':''} data-pointed={seat===n} key={n} aria-hidden="true">{n<covered?'✓':'?'}</span>)}</div>
   <p>{statuses[covered]}</p>
   <div className="probability"><strong>{exposureChance(covered)}%</strong><p>If the lecturer picks at random, the chance of landing on someone who can't explain it.</p></div>
   <div className="actions"><button onClick={point} disabled={running}>Lecturer points at someone</button><button className="text" disabled={running} onClick={()=>{setAnswered(0);setExposed(0);setSeat(-1);setResult('')}}>Clear tally</button></div>
   <p aria-live="polite">{result&&<b>{result} </b>}{answered+exposed} pointings · {answered} answered · {exposed} exposed</p>
   <small>Random picks are an assumption; real lecturers may not pick at random. This simulation is separate from your sample project.</small>
  </article>
 </div>
}
