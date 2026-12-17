import { useEffect, useRef, useState } from 'react'
import { useDispatch } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { Layers, LockKeyhole, Pause, Play, X } from 'lucide-react'
import type { AppDispatch } from '../store/store'
import { login, logout } from '../store/authSlice'
import { getDemoConfig } from '../services/requests'
import './Onboarding.css'

// Optional public MP4/WebM URL, or a file in public/demo/.
const videoUrl = import.meta.env.VITE_DEMO_VIDEO_URL?.trim() as string | undefined
const chapters = [
  { icon: '▱', role: 'Teacher', title: 'Start with a lesson.', object: 'Networking essentials', badge: 'New deck', detail: 'Create a home for your flashcards.', label: 'Create' },
  { icon: '✦', role: 'Teacher + AI', title: 'Notes become practice.', object: 'DNS translates domain names…', badge: 'Generate', detail: 'Review the AI draft before saving.', label: 'AI draft' },
  { icon: '▧', role: 'Teacher', title: 'Make it visual.', object: 'DNS → resolver → IP address', badge: 'Image added', detail: 'An illustration joins the flashcard.', label: 'Add image' },
  { icon: '↻', role: 'Student', title: 'A moment of recall.', object: 'What does DNS do?', badge: 'Reveal', detail: 'Think. Flip. Rate your recall.', label: 'Study' },
  { icon: '✓', role: 'Student', title: 'Come back right on time.', object: 'Next review scheduled', badge: 'Tomorrow', detail: 'Your recall guides the next review.', label: 'Progress' },
]

function Walkthrough() {
  const dialog = useRef<HTMLDialogElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const [open, setOpen] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [seconds, setSeconds] = useState(0)
  const [videoError, setVideoError] = useState(false)
  const hasVideo = Boolean(videoUrl) && !videoError
  const chapter = chapters[Math.min(4, Math.floor(seconds / 12))]
  useEffect(() => {
    if (!open || !playing || hasVideo || seconds >= 60) return
    const timer = window.setInterval(() => {
      if (!document.hidden) setSeconds(s => Math.min(60, s + 0.25))
    }, 250)
    return () => window.clearInterval(timer)
  }, [open, playing, hasVideo, seconds])
  function show() {
    setSeconds(0); setPlaying(false); dialog.current?.showModal(); setOpen(true)
  }
  function close() {
    video.current?.pause(); setPlaying(false); setOpen(false)
  }
  function togglePlayback() {
    if (hasVideo && video.current) {
      if (video.current.paused) void video.current.play().catch(() => setPlaying(false))
      else video.current.pause()
    } else {
      if (seconds >= 60) { setSeconds(0); setPlaying(true) }
      else setPlaying(value => !value)
    }
  }
  return <section className="rf-film-section" id="walkthrough" aria-labelledby="walkthrough-heading">
    <div className="rf-film-heading"><h2 id="walkthrough-heading">See Reflash in motion.</h2><small>A lesson. A deck. A little more remembered.</small></div>
    <button className="rf-film-poster" onClick={show} aria-label={hasVideo ? 'Watch the Reflash walkthrough' : 'Open the animated workflow preview'}>
      <span className="rf-browser-bar" aria-hidden="true"><i /><i /><i /><span>reflash / the walkthrough</span></span>
      <span className="rf-teaser" aria-hidden="true"><span className="rf-teaser-note"><b>Networking notes</b><i /><i /><i style={{ width: '65%' }} /></span><span className="rf-teaser-arrow">✦ →</span><span className="rf-teaser-cards"><small>READY TO RECALL</small><b>What does<br />DNS do?</b></span><span className="rf-play-label"><span className="rf-play-disc"><Play size={12} fill="currentColor" /></span><strong>{hasVideo ? 'Watch the walkthrough' : 'Preview the flow'}</strong><small>{hasVideo ? 'Play video' : '60 sec'}</small></span></span>
    </button>
    <div className="rf-film-caption"><span>Create → Practice → Remember</span><span>{hasVideo ? 'Play when you’re ready' : 'Animated preview · Demo video coming soon'}</span></div>
    <dialog className="rf-video-dialog" ref={dialog} onClose={close} onCancel={close} onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }} aria-labelledby="rf-video-title">
      <div className="rf-player">
        <div className="rf-player-head"><h3 id="rf-video-title">One lesson. The whole flow.</h3><button className="rf-player-close" aria-label="Close walkthrough" onClick={() => dialog.current?.close()}><X size={20} /></button></div>
        {open && (hasVideo ? <video ref={video} src={videoUrl} controls playsInline preload="metadata" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => { setVideoError(true); setPlaying(false); setSeconds(0) }} aria-label="Reflash application walkthrough" /> : <>
          <div className="rf-film-stage"><div className="rf-shot" key={chapter.label}><div className="rf-shot-icon" aria-hidden="true">{chapter.icon}</div><div><span className="rf-shot-label">{chapter.role}</span><h3 className="rf-shot-title">{chapter.title}</h3><div className="rf-shot-object"><span>{chapter.object}</span><span className="rf-shot-badge">{chapter.badge}</span></div><p className="rf-shot-sub">{chapter.detail}</p></div></div></div>
          <div className="rf-player-controls"><button className="rf-pause" onClick={togglePlayback}>{playing && seconds < 60 ? <Pause size={12} /> : <Play size={12} />}{playing && seconds < 60 ? 'Pause' : seconds >= 60 ? 'Replay' : 'Play'}</button><input className="rf-scrub" type="range" min="0" max="60" value={Math.floor(seconds)} step="1" onChange={e => setSeconds(Number(e.target.value))} aria-label="Preview position in seconds" /><span>{seconds >= 60 ? '1:00' : `0:${String(Math.floor(seconds)).padStart(2, '0')}`} / 1:00</span></div>
          <div className="rf-chapters" aria-label="Workflow chapters">{chapters.map((item, index) => <button className="rf-chapter" key={item.label} aria-pressed={chapter === item} onClick={() => setSeconds(index * 12)}>{item.label}</button>)}</div>
          <p className="rf-storyboard-note">{videoError ? 'Video unavailable. Explore the animated preview instead.' : 'Animated workflow preview. The recorded demo is coming soon.'}</p>
        </>)}
      </div>
    </dialog>
  </section>
}

export default function Onboarding() {
  const [flipped, setFlipped] = useState(false)
  const [motion, setMotion] = useState(true)
  const [demo, setDemo] = useState(false)
  const [busy, setBusy] = useState<'STUDENT' | 'TEACHER' | null>(null)
  const [error, setError] = useState<string | null>(null)
  const dispatch = useDispatch<AppDispatch>()
  const navigate = useNavigate()
  useEffect(() => { getDemoConfig().then(config => setDemo(config.demo)).catch(() => setError('The demo may be waking up. Please try again shortly.')) }, [])
  async function enterDemo(as: 'STUDENT' | 'TEACHER') {
    if (busy) return
    setBusy(as); setError(null)
    try {
      await dispatch(logout()).unwrap()
      await dispatch(login({ identifier: as === 'STUDENT' ? '2026_12_A_01' : 'demo.teacher', password: 'ReflashDemo2026!', role: as })).unwrap()
      navigate(as === 'STUDENT' ? '/dashboard' : '/teacher/dashboard')
    } catch { setError('Could not open the demo. The server may be waking up; please try again shortly.') }
    finally { setBusy(null) }
  }
  return <main className={`onboarding${motion ? '' : ' rf-still'}`}>
    <a href="#overview" className="onboarding-skip">Skip to content</a>
    <div className="onboarding-shell">
      <header className="rf-nav"><Link to="/" className="rf-logo" aria-label="Reflash home"><span className="rf-logo-mark"><Layers size={23} /></span>reflash<span className="rf-brand-dot">.</span></Link><nav className="rf-nav-right" aria-label="Landing page"><a className="rf-plain" href="#walkthrough">Explore</a><Link className="rf-outlined" to="/login">Open app ↗</Link></nav></header>
      <section className="rf-hero" id="overview" aria-labelledby="landing-title">
        <p className="rf-eyebrow">Small sessions. Lasting knowledge.</p>
        <h1 id="landing-title">Less cramming.<br />More <em>remembering.</em></h1>
        <p className="rf-sub">Flashcards that bring learning back. Right on time.</p>
        <div className="rf-actions"><a className="rf-primary" href="#roles">Explore the demo ↗</a><button className="rf-secondary" onClick={() => setFlipped(!flipped)}>Try a flashcard ⤵</button></div>
        <div className="rf-scene" aria-label="Interactive flashcard with illustrated study notes">
          <div className="rf-orbit" aria-hidden="true" /><span className="rf-star" aria-hidden="true">✳</span><span className="rf-tiny" aria-hidden="true">✦</span>
          <div className="rf-note rf-float" aria-hidden="true"><b>My notes</b><div className="rf-note-line" /><div className="rf-note-line" /><div className="rf-note-line short" /><div className="rf-note-line" /></div>
          <div className="rf-ai rf-float">✦ AI → flashcards</div>
          <div className="rf-card-stack"><div className="rf-backcard" aria-hidden="true" /><div className="rf-backcard second" aria-hidden="true" /><div className={`rf-studycard${flipped ? ' rf-flipped' : ''}`}><div className="rf-card-top"><span>{flipped ? 'The answer' : 'Networking'}</span><span>01 / 06</span></div><p className="rf-question" aria-live="polite">{flipped ? <>Domain names<br />→ IP addresses.</> : <>What does<br />DNS do?</>}</p><div className="rf-card-bottom"><span>{flipped ? 'A little recall. A longer memory.' : 'Think. Then flip.'}</span><button className="rf-turn" aria-label="Flip sample flashcard" onClick={() => setFlipped(!flipped)}>↻</button></div></div></div>
          <div className="rf-due rf-float"><span className="rf-check">✓</span><div>Next review<strong>Tomorrow</strong></div></div>
          <svg className="rf-book" viewBox="0 0 150 100" fill="none" aria-hidden="true"><path d="M9 20Q40 8 75 26Q110 8 140 20V83Q109 72 75 91Q42 73 9 83Z" fill="var(--accent)" stroke="var(--ink)" strokeWidth="1.5" /><path d="M14 12Q45 4 75 20Q106 4 135 12V76Q105 67 75 84Q44 67 14 76Z" fill="var(--panel)" stroke="var(--ink)" strokeWidth="1.5" /><path d="M75 20V84M25 27Q44 24 62 33M25 39Q44 36 62 45M25 51Q44 48 62 57M88 33Q108 24 126 27M88 45Q108 36 126 39M88 57Q108 48 126 51" stroke="var(--ink)" opacity=".45" /></svg>
          <svg className="rf-pencil" viewBox="0 0 120 30" aria-hidden="true"><path d="M8 9H95L113 15L95 21H8Z" fill="var(--accent)" stroke="var(--ink)" /><path d="M95 9V21M12 15H95M107 13L113 15L107 17" stroke="var(--ink)" fill="var(--ink)" /></svg>
          <p className="rf-path">LEARN &nbsp; → &nbsp; RECALL &nbsp; → &nbsp; REPEAT</p>
        </div>
      </section>
      <div className="rf-flow"><span><i>▱</i> Create a deck</span><span aria-hidden="true">→</span><span><i>↻</i> Practice recall</span><span aria-hidden="true">→</span><span><i>✳</i> Review on time</span></div>
      <Walkthrough />
      <section className="rf-roles" id="roles" aria-labelledby="roles-heading"><div className="rf-role-head"><h2 id="roles-heading">Your side of the classroom.</h2><small>{demo ? 'No signup. Just explore.' : 'Choose your perspective.'}</small></div><div className="rf-role-grid">
        <article className="rf-role"><div className="rf-mini-art" aria-hidden="true"><div className="rf-mini-card">Aa</div><div className="rf-mini-check">✓</div></div><h3>Student</h3><p>Learn. Flip. Remember.</p>{demo ? <button className="rf-role-button" disabled={busy !== null} onClick={() => enterDemo('STUDENT')}>{busy === 'STUDENT' ? 'Opening demo…' : 'Try student demo'}<span>↗</span></button> : <Link className="rf-role-button" to="/login">Student sign in ↗</Link>}</article>
        <article className="rf-role"><div className="rf-mini-art" aria-hidden="true"><div className="rf-mini-editor"><i /><i /><i style={{ width: '60%' }} /><b>✦</b></div></div><h3>Teacher</h3><p>Create. Share. Inspire.</p>{demo ? <button className="rf-role-button" disabled={busy !== null} onClick={() => enterDemo('TEACHER')}>{busy === 'TEACHER' ? 'Opening demo…' : 'Try teacher demo'}<span>↗</span></button> : <Link className="rf-role-button" to="/login">Teacher sign in ↗</Link>}</article>
        <article className="rf-role"><div className="rf-mini-art" aria-hidden="true"><div className="rf-network"><div className="rf-person">▦</div><div className="rf-person">●</div><div className="rf-person">●</div><div className="rf-person">●</div><div className="rf-person">●</div></div></div><h3>Administrator</h3><p>Connect the classroom.</p><span className="rf-private"><LockKeyhole size={12} /> Private access</span></article>
      </div>{error && <p className="onboarding-error" role="alert">{error}</p>}<div className="rf-demo-note"><span>Fictional data · Resets on restart · Use sample material only.</span><span>First visit may take a minute.</span></div></section>
      <footer className="rf-footer"><div><b>Reflash · IOE Pulchowk team project</b><br />Milan Gyawali · Most frontend development + backend integration</div><div className="rf-footer-links"><a href="https://github.com/mee-lan/reflash-front" target="_blank" rel="noreferrer">Frontend ↗</a><a href="https://github.com/mee-lan/reflash-backend" target="_blank" rel="noreferrer">Backend ↗</a><button className="rf-motion" aria-pressed={!motion} onClick={() => setMotion(!motion)}>{motion ? 'Pause motion' : 'Resume motion'}</button></div></footer>
    </div>
  </main>
}
