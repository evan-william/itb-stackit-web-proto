import bank from '../data/questions.json'
export const A='a1f3c9e', B='7d2e4b8'
export type Revision=keyof typeof bank
export const questions=bank
export const blank=()=>({prediction:-1,index:0,answers:[-1,-1,-1],flags:[false,false,false],reasons:['','','']})
export type Draft=ReturnType<typeof blank>
export const fresh=()=>({rev:A as Revision,passes:{[A]:[] as string[],[B]:[] as string[]},tries:{[A]:0,[B]:0},draft:blank(),result:null as null|{draft:Draft,already:boolean}})
export type State=ReturnType<typeof fresh>
export function score(rev:Revision,d:Draft){
 const scored=d.flags.filter(f=>!f).length
 const correct=questions[rev].filter((q,i)=>!d.flags[i] && q.options[d.answers[i]]?.correct).length
 return {correct,scored,pass:correct>=2}
}
export function finish(s:State):State{
 const ids=s.passes[s.rev],already=ids.includes('you')
 const passed=score(s.rev,s.draft).pass
 return {...s,result:{draft:s.draft,already},passes:{...s.passes,[s.rev]:passed&&!already?[...ids,'you']:ids},tries:{...s.tries,[s.rev]:s.tries[s.rev]+1},draft:blank()}
}
export function change(s:State):State{return {...s,rev:B,draft:blank(),result:null}}
export function rotate<T>(list:T[],attempt:number){const k=attempt%list.length;return [...list.slice(k),...list.slice(0,k)]}
export const key='explainback.demo.v1'
export function restore():State{try{const s=JSON.parse(localStorage.getItem(key)||'null');if(s && [A,B].includes(s.rev)&&Array.isArray(s.passes[s.rev])&&s.draft.answers.length===3)return s}catch{}return fresh()}

