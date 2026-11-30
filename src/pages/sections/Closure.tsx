const measures=[
 ['Modules explainable by at least two members','Counted before and after a session.','Pilot: — · Sample project: 3 of 5 (sample data)'],
 ['Gap between predicted and actual score','Every check asks for a prediction first, then shows the gap privately.','Pilot: —'],
 ['Completion','How many started checks are finished.','Pilot: —']
]
export function Validation(){
 return <section className="exp-section white" id="validate" data-header="light"><div className="exp-wrap">
  <h2>How we'll know it works.</h2>
  <p className="exp-lead">Three measures from our abstract, to be collected in a pilot with two or three UKWMS teams before the December demos. No pilot results yet.</p>
  <ol className="validation-list">{measures.map(([title,desc,state],i)=><li key={title}><span className="measure-number" aria-hidden="true">0{i+1}</span><h3>{title}</h3><p>{desc}</p><code>{state}</code></li>)}</ol>
  <p>Interviews will also measure how often classmates submit code they cannot explain.</p>
 </div></section>
}
const questions=[
 ['Is this grading?','No. Explain-Back belongs to the team and supports rehearsal, not grading. Results are private to each person.'],
 ['What if someone opens ChatGPT during a check?','We cannot stop that. Results are private and self-diagnostic, so cheating only fools the cheater. The pilot will test that.'],
 ['What does the team see?','One count per module and revision: how many teammates passed. Names, answers and scores never appear.'],
 ['Why does a result expire?','A result describes one revision of a module. When the code changes, the old result no longer describes the code, so the module starts again at 0 and a re-check is requested.'],
 ['Who are the teammates in the demo?','Sample teammates in a sample project, Kampus Cart. Only you are real, and only inside your own browser.'],
 ['Does it run my code?',"Not in this demo. Answer keys are computed ahead of time and checked against real Python by a script in the repository. Planned: Pyodide verifies ‘what does this print?’ keys in the browser."],
 ['Where is my progress stored?',"In your browser's local storage on this device. There are no accounts. Restart sample project clears it."]
]
export function FAQ(){
 return <section id="faq" className="exp-section" data-header="light"><div className="exp-wrap faq-wrap"><h2>Questions you might have.</h2>
  {questions.map(([question,answer])=><details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
 </div></section>
}
