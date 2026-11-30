import {useStillMotion} from '../motionPolicy'
import {useState,useEffect} from 'react'
import * as m from 'motion/react-m'
import {B,Draft,State,questions,rotate} from '../domain/model'
import {Code,Meter,Tag} from '../components/Shared'
export default function Check({s,edit,submit}:{s:State,edit:(p:Partial<Draft>)=>void,submit:()=>void}){
 const still=useStillMotion()
 const d=s.draft,i=d.index,q=questions[s.rev][i],predict=d.prediction<0
 const opts=rotate(q.options.map((_,j)=>j),s.tries[s.rev])
 const [expanded,expand]=useState(false)
 function field<K extends 'answers'|'flags'|'reasons'>(name:K,value:Draft[K][number]){edit({[name]:d[name].map((v,j)=>j===i?value:v)})}
 const valid=d.flags[i]||d.answers[i]>=0
 function next(){if(!valid)return;if(i===2)submit();else edit({index:i+1})}
 useEffect(()=>{function handle(e:KeyboardEvent){if(predict||e.ctrlKey||e.altKey||e.metaKey)return
 const key=e.key.toLowerCase();const j=/^[a-d]$/.test(key)?key.charCodeAt(0)-97:/^[1-4]$/.test(key)?Number(key)-1:-1
 if(j>=0&&opts[j]!==undefined&&!d.flags[i]){e.preventDefault();field('answers',opts[j])}
 if(key==='enter'&&!(e.target instanceof HTMLElement&&e.target.closest('button,select,a'))){e.preventDefault();next()}}
 window.addEventListener('keydown',handle);return ()=>window.removeEventListener('keydown',handle)})
 return <section className="check"><div className="status"><code>cart/pricing.py</code><Tag>{'rev '+s.rev}</Tag><Meter ids={s.passes[s.rev]}/><small>Closed-book · no AI</small></div><div className="checkgrid"><article className={'window codepanel '+(expanded?'expanded':'')}><header><button className="text expand" onClick={()=>expand(!expanded)}>{expanded?'Collapse code':'Expand code'}</button></header><Code rev={s.rev} range={q.lines}/></article><article className="window question">{s.rev===B&&<Tag>Re-check · line 5 changed in 7d2e4b8</Tag>}{predict?<><Tag>Private to you</Tag><h1>Predict before you answer.</h1><p>How many of the 3 questions will you get right? Your prediction stays private too.</p><div className="preds">{['None','One','Two','All three'].map((v,j)=><button key={v} onClick={()=>edit({prediction:j})}><b>{j}</b>{v}</button>)}</div><p>Read the code without running it. There are three questions.</p></>:<m.div key={i} initial={still?false:{opacity:0}} animate={{opacity:1}}><div className="line"><small>Question {i+1} of 3 · {q.kind}</small><button className="text blue" onClick={()=>document.querySelector<HTMLElement>('.code-scroll')?.focus()}>About {q.lines[0]===q.lines[1]?'line '+q.lines[0]:'lines '+q.lines.join('–')}</button></div><h1>{q.prompt}</h1>{q.snippet&&<pre className="snippet">{q.snippet}</pre>}<fieldset disabled={d.flags[i]}><legend className="sr">{q.prompt}</legend>{opts.map((j,k)=><label key={j}><input type="radio" name={'q'+i} checked={d.answers[i]===j} onChange={()=>field('answers',j)}/><small>{String.fromCharCode(65+k)}</small>{q.options[j].text}</label>)}</fieldset><button className="text" aria-pressed={d.flags[i]} onClick={()=>field('flags',!d.flags[i])}>{d.flags[i]?'Flagged — not scored':'Flag question'}</button>{d.flags[i]&&<select aria-label="Optional flag reason" value={d.reasons[i]} onChange={e=>field('reasons',e.target.value)}>{['','Unclear wording','Answer looks wrong','Not about this code'].map(v=><option key={v} value={v}>{v||'Optional reason'}</option>)}</select>}<div className="qactions"><button className="secondary" onClick={()=>edit(i?{index:i-1}:{prediction:-1})}>Back</button><span aria-label="Question progress">{d.answers.map((v,j)=>d.flags[j]?'⚑ ':v>=0?'✓ ':'○ ')}</span><button disabled={!valid} onClick={next}>{i===2?'Submit answers':'Next question'}</button></div><small>Keys A–D choose · Enter continues</small></m.div>}</article></div></section>
}
