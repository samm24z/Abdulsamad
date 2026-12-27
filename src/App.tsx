import { useEffect, useRef, useState, type ReactNode } from 'react'
import HeroBust from './HeroBust'
import { categories, projects, experience, credentials, education, toolkit, roles, type Role, EMAIL, GMAIL, RESUME, GITHUB, LINKEDIN, PHONE, type Project } from './data'

type Variant = 'primary' | 'secondary' | 'ghost'
function Button({ children, variant = 'secondary', active, href, onClick, className = '' }: {
  children: ReactNode; variant?: Variant; active?: boolean; href?: string; onClick?: () => void; className?: string
}) {
  const base = 'inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-150 active:scale-95 cursor-pointer whitespace-nowrap'
  const v = {
    primary: active ? 'bg-accent text-paper' : 'bg-ink text-paper hover:bg-accent active:bg-accent/80',
    secondary: active
      ? 'border border-ink bg-ink text-paper'
      : 'border border-ink/25 bg-surface/70 text-ink hover:border-ink hover:bg-surface active:bg-ink active:text-paper',
    ghost: 'hover:bg-ink/5 px-3 ' + (active ? 'bg-ink/10' : ''),
  }[variant]
  const cls = `${base} ${v} ${className}`
  return href ? <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" onClick={onClick} className={cls}>{children}</a>
    : <button onClick={onClick} className={cls}>{children}</button>
}

const Mono = ({ children, className = '' }: { children: ReactNode; className?: string }) =>
  <span className={`font-mono text-[11px] uppercase tracking-[0.14em] ${className}`}>{children}</span>

function Chip({ children }: { children: ReactNode }) {
  return <span className="rounded-md border border-ink/15 bg-surface px-2.5 py-1 font-mono text-xs transition hover:-translate-y-0.5 hover:border-accent hover:text-accent">{children}</span>
}

function SectionHead({ title, sub }: { title: string; sub?: string }) {
  return (
    <div className="mb-8 border-t border-ink pt-4">
      <h2 className="font-serif text-5xl md:text-6xl">{title}</h2>
      {sub && <p className="mt-3 max-w-xl text-sm text-ink/60">{sub}</p>}
    </div>
  )
}

function useCopy() {
  const [copied, setCopied] = useState('')
  return { copied, copy: (k: string, v: string) => { navigator.clipboard?.writeText(v).catch(() => {}); setCopied(k); setTimeout(() => setCopied(''), 1600) } }
}

function Modal({ p, onClose }: { p: Project; onClose: () => void }) {
  useEffect(() => {
    const h = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', h); return () => window.removeEventListener('keydown', h)
  }, [onClose])
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-sm md:items-center md:p-6" onClick={onClose}>
      <div onClick={e => e.stopPropagation()} className="rise max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl bg-paper p-6 md:rounded-3xl md:p-10">
        <div className="flex items-start justify-between gap-4">
          <div><Mono className="text-accent">Architecture &amp; Impact</Mono><h3 className="mt-2 font-serif text-4xl md:text-5xl">{p.name}</h3></div>
          <Button variant="ghost" onClick={onClose}>Close ✕</Button>
        </div>
        <div className="mt-8 grid gap-8 md:grid-cols-[1fr_200px]">
          <div><Mono className="text-ink/50">{p.label}</Mono><div className="mt-2 space-y-3 leading-relaxed">{p.description.map(d => <p key={d}>{d}</p>)}</div></div>
          <div className="rounded-2xl bg-panel p-5 text-panelfg"><div className="font-serif text-5xl text-lime">{p.metric}</div><Mono className="text-panelfg/60">{p.metricLabel}</Mono></div>
        </div>
        <div className="mt-8"><Mono className="text-ink/50">Highlights</Mono>
          <ul className="mt-3 space-y-2">{p.highlights.map(h => <li key={h} className="flex gap-3 text-sm"><span className="font-mono text-accent">→</span>{h}</li>)}</ul></div>
        <div className="mt-8"><Mono className="text-ink/50">Stack</Mono><div className="mt-3 flex flex-wrap gap-2">{p.stack.map(s => <Chip key={s}>{s}</Chip>)}</div></div>
        <div className="mt-10"><Button variant="primary" href={p.repo}>View on GitHub ↗</Button></div>
      </div>
    </div>
  )
}

function ResumeModal({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const h = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', h); return () => window.removeEventListener('keydown', h)
  }, [onClose])
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-sm md:items-center md:p-6" onClick={onClose}>
      <div onClick={e => e.stopPropagation()} className="rise flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-t-3xl bg-paper p-6 md:rounded-3xl md:p-10">
        <div className="flex items-start justify-between gap-4">
          <div><Mono className="text-accent">Resume</Mono><h3 className="mt-2 font-serif text-4xl md:text-5xl">Shaik Abdul Samad</h3></div>
          <Button variant="ghost" onClick={onClose}>Close ✕</Button>
        </div>
        <div className="mt-6 min-h-0 flex-1 overflow-hidden rounded-2xl border border-ink/15 bg-surface">
          <iframe title="Resume PDF" src={`${RESUME}#view=FitH`} className="h-[62vh] w-full" />
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button variant="primary" href={RESUME}>Open in new tab ↗</Button>
          <a href={RESUME} download="Shaik_Abdul_Samad_Resume.pdf" className="inline-flex cursor-pointer items-center justify-center rounded-full border border-ink/25 bg-surface/70 px-5 py-2.5 text-sm font-medium transition hover:border-ink hover:bg-surface active:scale-95">Download PDF</a>
        </div>
      </div>
    </div>
  )
}

function ContactModal({ onClose }: { onClose: () => void }) {
  const { copied, copy } = useCopy()
  const rows = [['Email', EMAIL, GMAIL], ['GitHub', GITHUB, GITHUB], ['LinkedIn', LINKEDIN, LINKEDIN], ['Phone', PHONE, '']]
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/50 p-4 backdrop-blur-sm" onClick={onClose}>
      <div onClick={e => e.stopPropagation()} className="rise w-full max-w-lg rounded-3xl bg-paper p-8">
        <div className="flex justify-between"><div><Mono className="text-accent">Contact</Mono><h3 className="mt-2 font-serif text-4xl">Let's talk.</h3></div><Button variant="ghost" onClick={onClose}>✕</Button></div>
        <div className="mt-6 divide-y divide-ink/10 rounded-2xl border border-ink/10 bg-surface">
          {rows.map(([k, v, h]) => (
            <div key={k} className="flex items-center justify-between gap-3 p-4">
              <div className="min-w-0"><Mono className="text-ink/50">{k}</Mono>{h ? <a href={h} target="_blank" rel="noopener noreferrer" className="block truncate text-sm hover:text-accent">{v}</a> : <span className="block truncate text-sm">{v}</span>}</div>
              <Button onClick={() => copy(k, v)} active={copied === k}>{copied === k ? 'Copied' : 'Copy'}</Button>
            </div>))}
        </div>
        <Button variant="primary" className="mt-5 w-full" href={GMAIL}>Request CV</Button>
      </div>
    </div>
  )
}

export default function App() {
  const [filter, setFilter] = useState<(typeof categories)[number]>('All')
  const [open, setOpen] = useState<Project | null>(null)
  const [contact, setContact] = useState(false)
  const [resumeOpen, setResumeOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [role, setRole] = useState<Role>('All Skills')
  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  const [seen, setSeen] = useState(false)
  const [animKey, setAnimKey] = useState(0)
  const [pinned, setPinned] = useState<string[]>([])
  const [bounce, setBounce] = useState('')
  const matrixRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = matrixRef.current; if (!el) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } }, { threshold: 0.15 })
    io.observe(el); return () => io.disconnect()
  }, [])
  const pickRole = (r: Role) => { setRole(r); setAnimKey(k => k + 1) }
  const togglePin = (n: string) => {
    setPinned(p => p.includes(n) ? p.filter(x => x !== n) : [...p, n])
    setBounce(n); setTimeout(() => setBounce(''), 260)
  }
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))
  const toggleTheme = () => {
    const next = !dark; setDark(next)
    document.documentElement.classList.toggle('dark', next)
    try { localStorage.setItem('theme', next ? 'dark' : 'light') } catch {}
  }
  const [section, setSection] = useState('projects')
  const { copied, copy } = useCopy()
  const shown = projects.filter(p => filter === 'All' || p.tags.includes(filter))

  useEffect(() => {
    const ids = ['projects', 'experience', 'education', 'toolkit']
    const h = () => { const y = window.scrollY + 160; let cur = ''; ids.forEach(i => { const el = document.getElementById(i); if (el && el.offsetTop <= y) cur = i }); setSection(cur) }
    window.addEventListener('scroll', h); return () => window.removeEventListener('scroll', h)
  }, [])

  const nav: [string, string][] = [['Projects', 'projects'], ['Research & Internships', 'experience'], ['Education', 'education'], ['Toolkit', 'toolkit']]

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/70 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2">
            <a href="#top" aria-label="Shaik Abdul Samad, home" className="mr-1 grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-xl bg-black transition hover:rotate-6 sm:mr-2 lg:mr-4"><img src="/logo.png" alt="" className="h-full w-full" /></a>
            <button type="button" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(open => !open)}
              className="grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-full border border-ink/25 bg-surface/70 transition hover:border-ink active:scale-95 lg:hidden">
              {menuOpen
                ? <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="m6 6 12 12M18 6 6 18" /></svg>
                : <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h16" /></svg>}
            </button>
            <nav className="hidden flex-1 items-center gap-1 lg:flex">
              {nav.map(([l, id]) => <Button key={id} variant="ghost" href={`#${id}`} active={section === id}>{l}</Button>)}
              <Button variant="ghost" href={GITHUB}>GitHub</Button>
              <Button variant="ghost" href={LINKEDIN}>LinkedIn</Button>
              <Button variant="ghost" onClick={() => setResumeOpen(true)}>Resume</Button>
            </nav>
            <div className="ml-auto flex items-center gap-2">
              <button onClick={toggleTheme} aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'} title={dark ? 'Light theme' : 'Dark theme'}
                className="grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-full border border-ink/25 bg-surface/70 transition hover:border-ink active:scale-95">
                {dark
                  ? <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
                  : <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>}
              </button>
              <Button variant="primary" className="hidden lg:inline-flex" onClick={() => setContact(true)}>Contact Me</Button>
            </div>
          </div>
          {menuOpen && <nav id="mobile-navigation" aria-label="Mobile navigation" className="mt-3 grid max-h-[calc(100dvh-5rem)] grid-cols-2 gap-1 overflow-y-auto border-t border-ink/10 pt-3 lg:hidden">
            {nav.map(([l, id]) => <Button key={id} variant="ghost" href={`#${id}`} active={section === id} onClick={() => setMenuOpen(false)} className="w-full justify-start whitespace-normal text-left">{l}</Button>)}
            <Button variant="ghost" href={GITHUB} onClick={() => setMenuOpen(false)} className="w-full justify-start">GitHub ↗</Button>
            <Button variant="ghost" href={LINKEDIN} onClick={() => setMenuOpen(false)} className="w-full justify-start">LinkedIn ↗</Button>
            <Button variant="ghost" onClick={() => { setMenuOpen(false); setResumeOpen(true) }} className="w-full justify-start">Resume</Button>
            <Button variant="primary" onClick={() => { setMenuOpen(false); setContact(true) }} className="w-full">Contact Me</Button>
          </nav>}
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6">
        <section id="top" className="relative py-20 md:py-32">
          <div className="relative grid items-center gap-10 lg:grid-cols-[1.25fr_0.75fr]">
          <div className="rise max-w-4xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-ink/15 bg-surface/60 px-3 py-1.5 backdrop-blur">
              <span className="h-2 w-2 animate-pulse rounded-full bg-lime ring-2 ring-ink" /><Mono>Hyderabad, India · B.E. AI &amp; ML Student</Mono>
            </div>
            <h1 className="font-serif text-6xl leading-[0.95] md:text-8xl">Shaik Abdul <em>Samad</em></h1>
            <p className="mt-6 font-mono text-sm md:text-base">AI &amp; Software Engineering Undergraduate <span className="text-accent">|</span> Agentic AI, RAG, Computer Vision &amp; MLOps</p>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/70">B.E. Computer Engineering (AI &amp; ML) student at MVSR Engineering College, Osmania University. I build agents, retrieval systems and vision models end to end.</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button variant="primary" href="#projects">Explore AI Projects →</Button>
              <Button onClick={() => setContact(true)}>Download / View CV</Button>
              <Button onClick={() => copy('hero', EMAIL)} active={copied === 'hero'}>{copied === 'hero' ? 'Copied!' : `Copy Email: ${EMAIL}`}</Button>
            </div>
          </div>
          <div className="relative h-[460px] overflow-hidden rounded-3xl border border-ink/15 bg-surface/40 backdrop-blur lg:h-[560px]">
            <HeroBust />
          </div>
          </div>
          <div className="relative mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-ink/15 bg-ink/15 md:grid-cols-4">
            {([
              ['6', 'Featured projects', () => go('projects')],
              ['3', 'AICTE internships', () => go('experience')],
              ['92%', 'Foodlens accuracy', () => { go('projects'); setOpen(projects.find(p => p.id === 'foodlens') ?? null) }],
              ['90%+', 'IBM response relevance', () => go('experience')],
            ] as [string, string, () => void][]).map(([a, b, act]) => (
              <button key={b} onClick={act} className="group relative cursor-pointer bg-surface/80 p-6 text-left backdrop-blur transition duration-200 hover:bg-surface active:scale-[.98]">
                <span className="absolute right-4 top-4 grid h-7 w-7 place-items-center rounded-full bg-ink/5 text-sm transition group-hover:rotate-45 group-hover:bg-lime group-hover:text-black">↗</span>
                <div className="font-serif text-5xl">{a}</div><Mono className="text-ink/50">{b}</Mono>
              </button>))}
          </div>
        </section>

        <section id="projects" className="py-20">
          <SectionHead title="Featured AI & Systems Projects" sub="Filter by domain, then open any card for architecture and impact." />
          <div className="mb-8 flex flex-wrap gap-2" role="tablist">
            {categories.map(c => <Button key={c} active={filter === c} onClick={() => setFilter(c)}>{c}{c !== 'All' && <span className="font-mono text-xs opacity-50">{projects.filter(p => p.tags.includes(c)).length}</span>}</Button>)}
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {shown.map((p, i) => (
              <div key={p.id} role="button" tabIndex={0} onClick={() => setOpen(p)} onKeyDown={e => e.key === 'Enter' && setOpen(p)} style={{ animationDelay: `${i * 40}ms` }}
                className="rise group flex cursor-pointer flex-col rounded-3xl border border-ink/10 bg-surface p-6 text-left transition duration-200 hover:-translate-y-1 hover:border-ink hover:shadow-[6px_6px_0_0_var(--ink)]">
                <div className="flex items-start justify-between"><Mono className="text-ink/40">{String(projects.indexOf(p) + 1).padStart(2, '0')}</Mono><a href={p.repo} target="_blank" rel="noopener noreferrer" onClick={e => e.stopPropagation()} aria-label={`${p.name} on GitHub`} title="View on GitHub" className="grid h-8 w-8 place-items-center rounded-full bg-ink/5 transition hover:rotate-45 hover:bg-lime hover:text-black">↗</a></div>
                <h3 className="mt-6 font-serif text-3xl">{p.name}</h3>
                <p className="mt-2 flex-1 text-sm text-ink/65">{p.blurb}</p>
                <div className="mt-5 flex flex-wrap gap-1.5">{p.tags.map(t => <span key={t} className="rounded-full bg-accent/10 px-2.5 py-1 font-mono text-[11px] text-accent">{t}</span>)}</div>
                <div className="mt-5 flex items-baseline gap-2 border-t border-ink/10 pt-4"><span className="font-serif text-2xl">{p.metric}</span><Mono className="text-ink/50">{p.metricLabel}</Mono></div>
              </div>))}
          </div>
        </section>

        <section id="experience" className="py-20">
          <SectionHead title="Internships & Achievements" sub="Applied research and engineering experience through AICTE programs." />
          <div className="grid items-start gap-10 lg:grid-cols-[1.4fr_1fr]">
            <ol className="relative space-y-4 border-l border-ink/20 pl-8">
              {experience.map(e => (
                <li key={e.org} className="group relative rounded-2xl border border-transparent p-5 transition hover:border-ink/10 hover:bg-surface">
                  <span className="absolute -left-[41px] top-7 h-3 w-3 rounded-full border-2 border-ink bg-paper transition group-hover:bg-lime" />
                  <Mono className="text-accent">{e.date}</Mono><h3 className="mt-1 font-serif text-3xl">{e.role} <span className="text-ink/40">@ {e.org}</span></h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/70">{e.text}</p>
                </li>))}
            </ol>
            <div className="self-start rounded-3xl bg-panel p-8 text-panelfg lg:-mt-10">
              <Mono className="text-lime">Additional credentials</Mono>
              <ul className="mt-5 space-y-3">{credentials.map(c => <li key={c.label}>{c.href
                ? <a href={c.href} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between gap-3 rounded-xl border border-panelfg/15 px-4 py-3 text-sm transition hover:border-lime hover:bg-panelfg/5">{c.label}<span className="text-lime">↗</span></a>
                : <div className="rounded-xl border border-panelfg/15 px-4 py-3 text-sm">{c.label}</div>}</li>)}</ul>
            </div>
          </div>
        </section>

        <section id="education" className="py-20">
          <SectionHead title="Education & Coursework" />
          <div className="divide-y divide-ink/10 rounded-3xl border border-ink/10 bg-surface">
            {education.map(e => (
              <div key={e.school} className="grid gap-4 p-6 md:grid-cols-[160px_1fr] md:p-8">
                <Mono className="pt-1 text-accent">{e.date}</Mono>
                <div><h3 className="font-serif text-3xl">{e.degree}</h3><p className="text-sm text-ink/60">{e.school}</p>
                  {e.courses.length > 0 && <div className="mt-4 flex flex-wrap gap-2">{e.courses.map(c => <Chip key={c}>{c}</Chip>)}</div>}</div>
              </div>))}
          </div>
        </section>

        <section id="toolkit" className="py-20">
          <SectionHead title="Technical & Design Toolkit" sub="Pick a role to highlight the skills behind it." />
          <div className="mb-5 flex flex-wrap gap-2" role="tablist">
            {roles.map(r => <Button key={r} active={role === r} onClick={() => pickRole(r)}>{r}</Button>)}
          </div>
          <div ref={matrixRef} className="divide-y divide-ink/10 rounded-3xl border border-ink/10 bg-surface/70 backdrop-blur">
            {toolkit.map((g, row) => (
              <div key={g.title} className="grid gap-3 px-5 py-4 md:grid-cols-[200px_1fr] md:items-start md:gap-6">
                <Mono className="pt-1.5 text-accent">{g.title}</Mono>
                <div className="flex flex-wrap gap-1.5">
                  {g.items.map((i, idx) => {
                    const on = role === 'All Skills' || i.roles.includes(role)
                    const hl = role !== 'All Skills' && on
                    const isPinned = pinned.includes(i.name)
                    const delay = Math.min(row * 70 + idx * 35, 900)
                    const tone = isPinned ? 'border-ink bg-ink text-paper' : hl ? 'border-accent bg-accent text-paper' : on ? 'border-ink/25 bg-surface' : 'border-ink/10 opacity-30'
                    return (
                      <button key={`${animKey}-${i.name}`} type="button" aria-pressed={isPinned} data-hl={hl} data-pinned={isPinned}
                        onClick={() => togglePin(i.name)}
                        style={{ '--d': `${delay}ms`, visibility: seen ? 'visible' : 'hidden' } as React.CSSProperties}
                        className={`pill rounded-full border px-3 py-1 font-mono text-xs ${tone} ${seen ? 'pill-in' : ''} ${bounce === i.name ? 'pill-bounce' : ''}`}>
                        <span className="dot" />{i.name}
                      </button>
                    )
                  })}
                </div>
              </div>))}
          </div>
          <div className="mt-4 flex h-8 items-center gap-3">
            <Mono className="text-ink/50">{pinned.length ? `${pinned.length} pinned: ${pinned.join(', ')}` : 'Click a skill to pin it'}</Mono>
            {pinned.length > 0 && <Button variant="ghost" onClick={() => setPinned([])}>Clear</Button>}
          </div>
        </section>

        <section className="pb-20">
          <div className="relative overflow-hidden rounded-[2rem] bg-panel p-8 text-panelfg md:p-16">
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-accent/50 blur-3xl" />
            <div className="relative">
              <Mono className="text-lime">Open to collaborations, research and engineering teams</Mono>
              <h2 className="mt-4 max-w-3xl font-serif text-5xl md:text-7xl">Let's build something intelligent.</h2>
              <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {[['Email', EMAIL, GMAIL], ['GitHub', 'github.com/samm24z', GITHUB], ['LinkedIn', 'LinkedIn profile', LINKEDIN], ['Phone', PHONE, '']].map(([k, label, link]) => (
                  <div key={k} className="rounded-2xl border border-panelfg/15 p-4 transition hover:border-lime hover:bg-panelfg/5">
                    <Mono className="text-panelfg/50">{k}</Mono>
                    <div className="mt-1 truncate text-sm">{label}</div>
                    <div className="mt-3 flex gap-2">
                      {link && <a href={link} target="_blank" rel="noopener noreferrer" className="rounded-full bg-lime px-3 py-1 text-xs font-medium text-black transition hover:scale-105 active:scale-95">Open</a>}
                      <button onClick={() => copy('f' + k, k === 'GitHub' ? GITHUB : k === 'LinkedIn' ? LINKEDIN : label)} className="cursor-pointer rounded-full border border-panelfg/30 px-3 py-1 text-xs transition hover:bg-panelfg/10 active:scale-95">{copied === 'f' + k ? 'Copied ✓' : 'Copy'}</button>
                    </div>
                  </div>))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t border-ink/10 py-8 text-center"><Mono className="text-ink/50">© 2026 Shaik Abdul Samad · Hyderabad, India</Mono></footer>

      {open && <Modal p={open} onClose={() => setOpen(null)} />}
      {resumeOpen && <ResumeModal onClose={() => setResumeOpen(false)} />}
      {contact && <ContactModal onClose={() => setContact(false)} />}
    </div>
  )
}
