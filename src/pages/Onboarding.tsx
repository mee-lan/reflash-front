import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowUpRight, ArrowRight, BookOpen, Check, Code2, GraduationCap, Layers, RotateCcw, ShieldCheck, Sparkles } from 'lucide-react'
import type { AppDispatch } from '../store/store'
import { login, logout } from '../store/authSlice'
import { getDemoConfig } from '../services/requests'
import './Onboarding.css'

type Role = 'Student' | 'Teacher' | 'Administrator'
const workflows: Record<Role, { title: string; detail: string; steps: string[] }> = {
  Student: { title: 'A little recall. A longer memory.', detail: 'Students study assigned decks, reveal an answer, and rate their recall. The scheduler uses that feedback to decide what comes next.', steps: ['Open an assigned course', 'Study and rate a flashcard', 'Return to progress and review'] },
  Teacher: { title: 'Turn a lesson into practice.', detail: 'Teachers create and edit Markdown flashcards for their courses, optionally draft cards with Gemini, and assemble printable quizzes.', steps: ['Open an assigned class', 'Create or edit a deck', 'Generate a quiz and print it'] },
  Administrator: { title: 'Keep the classroom connected.', detail: 'Administrators create student and teacher profiles, manage courses, and assign membership. Administrator login is private in this public demo.', steps: ['Create student and teacher profiles', 'Create a course', 'Assign its students and teachers'] },
}

export default function Onboarding() {
  const [role, setRole] = useState<Role>('Student')
  const [flipped, setFlipped] = useState(false)
  const [demo, setDemo] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const dispatch = useDispatch<AppDispatch>()
  const navigate = useNavigate()
  useEffect(() => { getDemoConfig().then(config => setDemo(config.demo)).catch(() => setError('The live demo is not ready yet. You can explore the overview below.')) }, [])
  async function enterDemo(as: 'STUDENT' | 'TEACHER') {
    setBusy(true); setError(null)
    try {
      await dispatch(logout()).unwrap()
      await dispatch(login({ identifier: as === 'STUDENT' ? '2026_12_A_01' : 'demo.teacher', password: 'ReflashDemo2026!', role: as })).unwrap()
      navigate(as === 'STUDENT' ? '/dashboard' : '/teacher/dashboard')
    } catch { setError('Could not open the demo. The server may be waking up; please try again shortly.') }
    finally { setBusy(false) }
  }
  const workflow = workflows[role]
  return <main className="onboarding">
    <a href="#overview" className="onboarding-skip">Skip to project overview</a>
    <div className="onboarding-shell">
      <header className="onboarding-nav">
        <Link to="/" className="onboarding-brand"><span><Layers size={22} /></span>reflash<span className="onboarding-dot">.</span></Link>
        <nav aria-label="Project navigation"><a href="#workflows">How it works</a><a href="#built">Behind the build</a><Link to="/login" className="onboarding-nav-demo">Open app <ArrowUpRight size={16} /></Link></nav>
      </header>
      <section className="onboarding-hero" id="overview">
        <div>
          <p className="onboarding-eyebrow"><span /> A student project, ready to explore</p>
          <h1>Learn it.<br />Recall it.<br /><em>Keep it.</em></h1>
          <p className="onboarding-lead">A spaced-repetition learning platform that connects classroom content with everyday recall.</p>
          <div className="onboarding-actions"><a href="#workflows" className="onboarding-primary">Take the quick tour <ArrowRight size={18} /></a><a href="https://github.com/mee-lan/reflash-front" target="_blank" rel="noreferrer" className="onboarding-source"><Code2 size={18} /> View the code</a></div>
          <p className="onboarding-small">Built as a seventh-semester minor project at IOE Pulchowk Campus.</p>
        </div>
        <div className="onboarding-preview" aria-label="Interactive sample flashcard">
          <div className="onboarding-preview-top"><span><BookOpen size={16} /> Networking essentials</span><span>01 / 06</span></div>
          <div className="onboarding-flashcard"><span className="onboarding-eyebrow">{flipped ? 'The answer' : 'A moment of recall'}</span><h2>{flipped ? 'Domain names → IP addresses.' : 'What does DNS do?'}</h2><p>{flipped ? 'A browser usually asks a recursive resolver to find the address associated with a domain.' : 'Think of the answer before you turn the card. That small effort is the point.'}</p><button onClick={() => setFlipped(!flipped)}>{flipped ? 'Try again' : 'Reveal answer'} <RotateCcw size={16} /></button></div>
          <div className="onboarding-review"><span>Recall → feedback → next review</span><span><Check size={15} /> Built around practice</span></div>
          <p className="onboarding-caption">Interactive sample · no account needed</p>
        </div>
      </section>
      <div className="onboarding-strip"><span><GraduationCap size={19} /> Three connected roles</span><span><RotateCcw size={19} /> Spaced repetition</span><span><Sparkles size={19} /> Optional AI drafts</span><span><ShieldCheck size={19} /> Role-based access</span></div>
      <section className="onboarding-workflows" id="workflows">
        <div className="onboarding-section-heading"><p className="onboarding-eyebrow">The project in a minute</p><h2>One platform.<br />Three perspectives.</h2><p>Explore the workflow without signing in, or jump into a seeded demo account.</p></div>
        <div className="onboarding-tour">
          <div role="tablist" aria-label="Role workflows" className="onboarding-tabs">{(Object.keys(workflows) as Role[]).map(item => <button role="tab" aria-selected={role === item} aria-controls="role-panel" id={`tab-${item}`} key={item} onClick={() => setRole(item)}>{item}<ArrowUpRight size={17} /></button>)}</div>
          <div role="tabpanel" id="role-panel" aria-labelledby={`tab-${role}`} className="onboarding-role-panel"><span className="onboarding-role-number">0{Object.keys(workflows).indexOf(role) + 1}</span><h3>{workflow.title}</h3><p>{workflow.detail}</p><ol>{workflow.steps.map(step => <li key={step}><Check size={16} />{step}</li>)}</ol>
            {role !== 'Administrator' && demo ? <button className="onboarding-primary" disabled={busy} onClick={() => enterDemo(role === 'Student' ? 'STUDENT' : 'TEACHER')}>{busy ? 'Opening demo…' : `Try the ${role.toLowerCase()} demo`}<ArrowRight size={17} /></button> : <Link to="/login" className="onboarding-source">{role === 'Administrator' ? 'Public access: student & teacher only' : 'Go to sign in'} <ArrowUpRight size={16} /></Link>}
          </div>
        </div>
        {error && <p className="onboarding-error" role="alert">{error}</p>}
        <aside className="onboarding-demo-note"><RotateCcw size={19} /><div><strong>A shared, resettable demo.</strong><p>All data is fictional. Changes reset when the server restarts, and the first visit after inactivity may take about a minute. Please use sample learning material only.</p>{demo && <details><summary>Prefer signing in yourself?</summary><p>Student: <code>2026_12_A_01</code> · Teacher: <code>demo.teacher</code><br />Shared demo password: <code>ReflashDemo2026!</code></p></details>}</div></aside>
      </section>
      <section className="onboarding-built" id="built"><div><p className="onboarding-eyebrow">Behind the build</p><h2>Frontend care.<br />Full-stack thinking.</h2><p>I'm Milan Gyawali, a final-year Computer Engineering student at IOE Pulchowk Campus and AWS Certified Solutions Architect – Associate.</p><p>I built most of Reflash's frontend with teammate support, and contributed to backend work and integration. This was a team project; the repositories show the implementation behind the demo.</p><div className="onboarding-repos"><a href="https://github.com/mee-lan/reflash-front" target="_blank" rel="noreferrer">Frontend repository <ArrowUpRight size={16} /></a><a href="https://github.com/mee-lan/reflash-backend" target="_blank" rel="noreferrer">Backend repository <ArrowUpRight size={16} /></a></div></div><div className="onboarding-stack"><Code2 size={25} /><h3>What connects it all</h3><dl><div><dt>Interface</dt><dd>React · TypeScript · Vite · Redux Toolkit</dd></div><div><dt>Application</dt><dd>Java · Spring Boot · Spring Security</dd></div><div><dt>Demo data</dt><dd>H2 in memory · seeded on restart</dd></div><div><dt>Optional services</dt><dd>Gemini card drafts · Supabase images</dd></div></dl><p>Browser → Spring Boot → H2<br />One origin. Session-based authentication.</p></div></section>
      <footer className="onboarding-footer"><Link to="/" className="onboarding-brand">reflash.</Link><span>Built to make the next review count.</span><a href="#overview">Back to top ↑</a></footer>
    </div>
  </main>
}
