const pipeline=[
 {name:'Repo',status:'planned',role:'Connect a Python repository and mark up to eight modules.',demo:'Kampus Cart, a bundled sample project.'},
 {name:'Questions',status:'planned',role:'Gemini writes questions about the exact code. API keys and personal data are removed before code is sent.',demo:'Fixed three-question sets per revision.'},
 {name:'Answer keys',status:'planned',role:"Pyodide runs pure-Python functions in the browser to check ‘what does this print?’ answers.",demo:'Keys computed ahead of time and checked against real Python by verify/.'},
 {name:'Private result',status:'live',role:'Prediction, score and the reasoning behind each answer.',demo:'Stored in your browser only.'},
 {name:'Team count',status:'simulated',role:'Firebase keeps one count per module and revision.',demo:'A local count plus simulated teammates.'},
 {name:'Revision watch',status:'live',role:'A result belongs to one revision. A new revision starts at 0.',demo:'The commit is simulated. The expiry is real.'}
]
const icons={planned:'○',live:'●',simulated:'◌'} as const
export default function Build(){
 return <><h2>What runs today, and what plugs in next.</h2>
 <ol className="pipeline">{pipeline.map(step=><li key={step.name}>
  <span className={'pipeline-point '+step.status} aria-hidden="true">{icons[step.status as keyof typeof icons]}</span><span className="sr">{step.status}</span>
  <h3>{step.name}</h3><p>{step.role}</p><small><b>In this demo</b>{step.demo}</small>
 </li>)}</ol>
 <p className="pipeline-key">● Runs in this demo <span>◌ Simulated</span> ○ Planned</p>
 <small>Everything marked ○ is not built yet.</small></>
}
