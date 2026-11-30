import type {OpenAbout} from '../components/Navigation'
import {CinemaHero,DataArt,Wallpaper} from '../components/Cinema'
import {Story} from '../components/Story'
import {Capabilities} from '../components/Capabilities'
import {EvidenceNumber} from '../components/Feedback'
import {Actions} from '../components/Shared'
import {State} from '../domain/model'
const sources=[['UKWMS · Newsletter Totus Tuus 5.13','https://repositori.ukwms.ac.id/id/eprint/46266/1/Newsletter%20Totus%20Tuus%20Vol.%205.13.pdf'],['Chegg · Global Student Survey 2025','https://8dfb1bf9-2f43-45af-abce-2877b9157e2c.usrfiles.com/ugd/8dfb1b_2d132a015d2a405893643b746d1bdf56.pdf'],['Bastani et al. · PNAS, 2025','https://pmc.ncbi.nlm.nih.gov/articles/PMC12232635/'],['Forney · PostCommit, ASEE 2026','https://peer.asee.org/postcommit-genai-powered-code-to-concept-assessment-for-computer-science-students.pdf'],['Classmoji','https://github.com/classmoji/classmoji']]
export default function Home({s,openAbout}:{s:State,openAbout:OpenAbout}){
 return <><CinemaHero s={s} openAbout={openAbout}/><Story/>
 <section className="section evidence" id="evidence" data-header="light"><h2>The gap stays hidden until someone is asked.</h2><div className="thirds">{[['95.97%','of UKWMS students have used AI, mostly for coursework. [1]'],['95%','of Indonesian undergraduates surveyed (n=701) used generative AI for study, the highest in a 15-country survey. [2]'],['17% lower','scores for high-school maths students (about 1,000, randomized trial, Turkey) once unrestricted GPT access was removed, and they did not notice. [3]']].map(([n,p],i)=><article key={n}><DataArt index={i}/><EvidenceNumber text={n}/><p>{p}</p>{i===2&&<small>Bars show the relative size of the gap, not raw scores.</small>}</article>)}</div><div className="evidence-notes"><p>Team observation, not yet measured: classmates often submit code they cannot explain. Interviews will measure it.</p><p>ChatGPT can quiz you on a repository, but it keeps no record of who understands which module and does not notice when code changes. PostCommit [4] and Classmoji [5] quiz students on their own code as tools for lecturers. Explain-Back belongs to the team and is for rehearsal, not grading.</p></div><details><summary>Sources</summary><ol>{sources.map(([name,url])=><li key={url}><a href={url}>{name}</a></li>)}</ol></details></section>
 <Capabilities/><section className="section closecta"><Wallpaper/><h2>Which part of your code needs a second explainer?</h2><Actions/></section></>
}
