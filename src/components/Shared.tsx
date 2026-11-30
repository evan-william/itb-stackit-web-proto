import {useStillMotion,stillMode} from '../motionPolicy'
import * as m from 'motion/react-m'
import {flushSync} from 'react-dom'
import {memo,useEffect,useRef} from 'react'
import source from '../data/pricing.json'
import {B,Revision} from '../domain/model'
export function Echo(){return <svg width="23" height="23" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 3h11a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H9l-5 4v-4a3 3 0 0 1-2-3V6a3 3 0 0 1 2-3Z" stroke="currentColor" strokeWidth="1.6"/><path d="M20 9h1v10l1 3-5-3h-6v-2h5a4 4 0 0 0 4-4Z" fill="currentColor"/></svg>}
export function Tag({children}:{children:string}){return <small className={'tag '+children.split(' ')[0].toLowerCase()}>{children}</small>}
export function Meter({ids,expired=false}:{ids:string[],expired?:boolean}){return <span className={'meter '+(expired?'expired':'')} aria-live="polite" aria-label={'Team coverage is now '+ids.length+' of 4'}>{[0,1,2,3].map(i=><i key={i} className={ids[i]?(ids[i]==='you'?'filled':'filled simulated'):''} />)}<b key={ids.length}>{ids.length}/4</b></span>}
function tokens(line:string){return line.split(/("""[^"]*"""|\b(?:def|if|return|True|False)\b|\b\d+\b|\b\w+(?=\())/g).map((t,i)=><span key={i} className={i%2===0?'':t.startsWith('"')?'str':/^\d/.test(t)?'num':/^(def|if|return|True|False)$/.test(t)?'kw':'fn'}>{t}</span>)}
export const Code=memo(function Code({rev,range,excerpt=false,startLine=excerpt?17:1,folded=false}:{rev:Revision,range:number[],excerpt?:boolean,startLine?:number,folded?:boolean}){
 const ref=useRef<HTMLDivElement>(null)
 useEffect(()=>{const el=ref.current;if(!el||excerpt||folded)return;const row=el.querySelector<HTMLElement>('[data-row="'+range[0]+'"]');if(row&&el.scrollHeight>el.clientHeight)el.scrollTop=Math.max(0,row.offsetTop-el.offsetTop-36)},[range[0],excerpt,folded])
 return <div className="code-scroll" tabIndex={0} ref={ref} aria-label="Source code of cart/pricing.py"><span className="sr">Lines {range.join(' to ')} are highlighted</span><pre>{source.map((l,i)=>i+1<startLine||(folded&&i>5&&i<16)?null:folded&&i===5?<div className="folded-lines" key={i}>⋯ lines 6–16 unchanged</div>:<div key={i} data-row={i+1} className={i+1>=range[0]&&i+1<=range[1]?'lit':''}><span aria-hidden="true" className="ln">{i===4&&rev===B?'• ':''}{i+1}</span><span className="code-text" style={{'--indent':l.length-l.trimStart().length} as React.CSSProperties}>{tokens(i===4&&rev===B?'BULK_MIN_QTY = 6':l)}</span></div>)}</pre></div>
},(previous,next)=>previous.rev===next.rev && previous.excerpt===next.excerpt && previous.startLine===next.startLine && previous.folded===next.folded &&
 previous.range[0]===next.range[0] && previous.range[1]===next.range[1])
export function Jump({to,children,secondary=false}:{to:string,children:React.ReactNode,secondary?:boolean}){return <a className={'btn '+(secondary?'secondary':'')} href={'#/'+to} onClick={event=>{
 if(to!=='check'||!['','#/'].includes(location.hash)||!document.startViewTransition||
 stillMode||matchMedia('(prefers-reduced-motion: reduce)').matches||event.button!==0||
 event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return
 event.preventDefault()
 document.startViewTransition(()=>flushSync(()=>{
  history.pushState(null,'','#/check')
  window.dispatchEvent(new Event('hashchange'))
 }))
 }}>{children}</a>}
export function Actions(){return <div className="actions"><Jump to="check">Try one question</Jump><Jump to="team" secondary>Open the sample project</Jump></div>}
export function Appear({children}:{children:React.ReactNode}){const still=useStillMotion();return still?<div>{children}</div>:<m.div initial={{opacity:0}} animate={{opacity:1}} transition={{duration:.16}}>{children}</m.div>}
