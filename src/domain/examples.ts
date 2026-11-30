import {A,B,Revision,questions} from './model'

export const people=['You','Teammate 2','Teammate 3','Teammate 4']
export const sampleAnswers=[
 {prediction:2,choices:['51000','11111','It never returns more than 15.']},
 {prediction:2,choices:['51000','11110','It never returns more than 15.']},
 {prediction:3,choices:['54000','12345','It never returns more than 15.']},
 null
]
export function privateExample(index:number){
 const sample=sampleAnswers[index]
 if(!sample)return null
 const review=questions[A].map((q,i)=>({question:q,option:q.options.find(option=>option.text===sample.choices[i])!}))
 const score=review.filter(({option})=>option.correct).length
 return {prediction:sample.prediction,score,review,passed:score>=2}
}
export const teamExample=[
 ['cart/pricing.py',2],['cart/orders.py',3],['cart/menu.py',2],['cart/queue.py',1],['cart/receipts.py',4]
] as const
export const exposureChance=(covered:number)=>(4-covered)*25
export const pickTeammate=(random=Math.random())=>Math.floor(random*4)
export function discountedTotal(unitPrice:number,qty:number,member:boolean,revision:Revision){
 const subtotal=unitPrice*qty
 const percentage=(member?10:0)+(qty>=(revision===A?5:6)?5:0)
 return subtotal-Math.floor(subtotal*percentage/100)
}
export const comparison=[
 [12000,4,true],[12000,5,true],[12000,5,false],[12000,6,true]
].map(([price,qty,member])=>{
 const input=[Number(price),Number(qty),Boolean(member)].join(', ').replace('true','True').replace('false','False')
 const before=discountedTotal(Number(price),Number(qty),Boolean(member),A)
 const after=discountedTotal(Number(price),Number(qty),Boolean(member),B)
 return {input,before,after,changed:before!==after}
})
