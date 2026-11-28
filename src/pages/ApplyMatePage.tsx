import { useEffect, useState } from 'react'
import { ArchitectureDiagram } from '../components/ArchitectureDiagram'
import { siteConfig } from '../data/site'

const demoUrl = import.meta.env.VITE_APPLYMATE_DEMO_URL

const architecture = [
  [{ label: 'React + TypeScript', sublabel: 'Responsive candidate workspace' }],
  [{ label: 'Spring Boot REST API', sublabel: 'JWT authentication · owner-scoped endpoints' }],
  [
    { label: 'Candidate services', sublabel: 'Profile · resume · preferences' },
    { label: 'Job workflows', sublabel: 'Matching · draft approval · tracking' },
  ],
  [
    { label: 'PostgreSQL', sublabel: 'Flyway migrations · JSONB analysis' },
    { label: 'Private file storage', sublabel: 'Resume versions · Apache Tika' },
  ],
]

export function ApplyMatePage() {
  useEffect(() => {
    document.title = 'ApplyMate AI | Product case study · Sushant Kumar'
    const canonical = document.querySelector('link[rel="canonical"]')
    canonical?.setAttribute('href', `${siteConfig.siteUrl}/projects/applymate-ai`)
    const description = document.querySelector('meta[name="description"]')
    const summary = 'ApplyMate AI is a human-guided job search and application management platform built with React, TypeScript, Java, Spring Boot and PostgreSQL.'
    description?.setAttribute('content', summary)
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', 'ApplyMate AI | Product case study · Sushant Kumar')
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', summary)
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', `${siteConfig.siteUrl}/projects/applymate-ai`)
    window.scrollTo(0, 0)
  }, [])

  return <main className="min-h-screen bg-slate-50 text-slate-900">
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="/" className="text-sm font-semibold text-slate-800">Sushant Kumar <span className="ml-2 text-slate-400">/ Product case study</span></a>
        <div className="flex items-center gap-3">
          <a className="hidden text-sm text-slate-600 hover:text-blue-700 sm:inline" href="/">Portfolio home</a>
            <a className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700" href="https://github.com/sushantapi/applymate-ai" target="_blank" rel="noreferrer">GitHub source · private ↗</a>
        </div>
      </div>
    </header>

    <section className="overflow-hidden bg-slate-950 text-white">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-[1.05fr_.95fr] md:py-24">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-blue-100"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Personal product · In active development</div>
          <h1 className="mt-6 max-w-2xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">A more thoughtful way to manage your job search.</h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-slate-300">ApplyMate AI brings job discovery, evidence-based matching, application drafts, candidate approval, and follow-up tracking into one workspace.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {demoUrl ? <a className="rounded-lg bg-blue-500 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-400" href={demoUrl} target="_blank" rel="noreferrer">Open live demo ↗</a> : <span className="rounded-lg border border-white/20 bg-white/5 px-5 py-3 text-sm text-slate-300">Live demo deployment in progress</span>}
            <a className="rounded-lg border border-white/20 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10" href="https://github.com/sushantapi/applymate-ai" target="_blank" rel="noreferrer">GitHub source · private ↗</a>
          </div>
          <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-400"><span>Java 21</span><span>Spring Boot</span><span>PostgreSQL</span><span>React + TypeScript</span></div>
        </div>
        <WorkspacePreview />
      </div>
    </section>

    <section className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
      <div className="grid gap-10 md:grid-cols-[.7fr_1.3fr]">
        <div><p className="text-xs font-bold uppercase tracking-[.16em] text-blue-700">The problem</p><h2 className="mt-3 text-2xl font-semibold tracking-tight">Good opportunities get lost in the process.</h2></div>
        <div className="space-y-4 text-sm leading-7 text-slate-600"><p>Job searching can mean keeping profile versions, role requirements, application forms, and follow-ups across disconnected tools. It can also make it hard to tell which match signals are grounded in your own information.</p><p>ApplyMate organizes those steps and makes review part of the product. Matching is presented as a signal to inspect, and application drafts stay under candidate control.</p></div>
      </div>
    </section>

    <section className="border-y border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
        <p className="text-xs font-bold uppercase tracking-[.16em] text-blue-700">Product workflow</p><h2 className="mt-3 text-2xl font-semibold tracking-tight">From profile to follow-up, with a human in the loop.</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{[
          ['01', 'Build your profile', 'Add your experience, confirmed skills, resume versions, and job preferences.'],
          ['02', 'Review job signals', 'Compare an opportunity with your resume, skills, experience, and preferences.'],
          ['03', 'Approve a draft', 'Edit the application draft, request review, then approve the exact version yourself.'],
          ['04', 'Track the outcome', 'Open the employer page, submit there, and record the status and follow-ups.'],
        ].map(([number, title, body]) => <article key={number} className="rounded-xl border border-slate-200 bg-slate-50 p-5"><span className="text-xs font-bold tracking-widest text-blue-700">{number}</span><h3 className="mt-4 font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{body}</p></article>)}</div>
        <p className="mt-5 text-xs text-slate-500">ApplyMate prepares the handoff only. It does not fill in or submit employer forms.</p>
      </div>
    </section>

    <section className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
      <div className="grid gap-9 lg:grid-cols-[.7fr_1.3fr]">
        <div><p className="text-xs font-bold uppercase tracking-[.16em] text-blue-700">Architecture</p><h2 className="mt-3 text-2xl font-semibold tracking-tight">A modular backend with a focused client.</h2><p className="mt-4 text-sm leading-7 text-slate-600">The current build is a Spring Boot modular monolith. Database changes are versioned with Flyway, resumes are stored privately with version metadata, and APIs are protected with JWT authentication and candidate ownership checks.</p></div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8"><ArchitectureDiagram rows={architecture} ariaLabel="React TypeScript client connects to Spring Boot REST APIs, candidate and job services, PostgreSQL, and private resume storage." /></div>
      </div>
      <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{['React · TypeScript · Vite', 'Java 21 · Spring Boot', 'PostgreSQL · Flyway · Hibernate', 'JWT · Apache Tika'].map(item => <div key={item} className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700">{item}</div>)}</div>
    </section>

    <section className="border-y border-slate-200 bg-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 md:grid-cols-3">
        <Principle title="Candidate-owned facts" text="Skills and profile details are explicitly confirmed by the candidate; the product avoids inventing personal claims." />
        <Principle title="Approval tied to a version" text="Each decision records the reviewed draft version so changed content must be reviewed again." />
        <Principle title="Private by default" text="Resume access and candidate workflows are scoped to the authenticated account." />
      </div>
    </section>

    <footer className="mx-auto flex max-w-6xl flex-col justify-between gap-4 px-5 py-8 text-sm text-slate-500 sm:flex-row sm:items-center">
      <span>Designed and built by {siteConfig.name}</span><div className="flex gap-5"><a className="hover:text-blue-700" href="/">Portfolio</a><a className="hover:text-blue-700" href={siteConfig.github} target="_blank" rel="noreferrer">GitHub profile</a><a className="hover:text-blue-700" href="https://github.com/sushantapi/applymate-ai" target="_blank" rel="noreferrer">ApplyMate repository ↗</a></div>
    </footer>
  </main>
}

function Principle({ title, text }: { title: string; text: string }) { return <article className="border-l-2 border-blue-500 pl-4"><h3 className="font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{text}</p></article> }

function WorkspacePreview() {
  const [draft, setDraft] = useState('With my experience building Java and Spring Boot APIs, I have worked on REST services and PostgreSQL-backed workflows. I would be glad to discuss how I can contribute to Northstar Labs.')
  const [version, setVersion] = useState(2)
  const [editing, setEditing] = useState(false)
  const [approved, setApproved] = useState(false)

  function saveDraft() {
    setVersion(current => current + 1)
    setEditing(false)
    setApproved(false)
  }

  function resetPreview() {
    setDraft('With my experience building Java and Spring Boot APIs, I have worked on REST services and PostgreSQL-backed workflows. I would be glad to discuss how I can contribute to Northstar Labs.')
    setVersion(2)
    setEditing(false)
    setApproved(false)
  }

  return <div className="relative rounded-2xl border border-white/15 bg-slate-900/80 p-3 shadow-2xl shadow-blue-950/60">
    <div className="flex items-center justify-between border-b border-white/10 px-3 pb-3"><div className="flex items-center gap-2 text-xs font-semibold"><span className="grid h-6 w-6 place-items-center rounded-md bg-blue-500 text-white">a</span> ApplyMate <span className="text-slate-500">/</span> Applications</div><span className="rounded-full border border-blue-300/25 bg-blue-300/10 px-2 py-1 text-[9px] text-blue-200">SYNTHETIC DEMO</span></div>
    <div className="grid gap-3 p-2 sm:grid-cols-[.75fr_1.25fr]">
      <div className="space-y-3 rounded-xl bg-white/[.04] p-4"><p className="text-[9px] font-bold tracking-[.15em] text-slate-400">SAMPLE PIPELINE</p>{[['01','Profile ready'],['02','Job match reviewed'],['03',approved ? `Version ${version} approved` : 'Draft ready']].map(([n,t]) => <div key={n} className="flex items-center gap-2 text-xs text-slate-200"><span className="grid h-6 w-6 place-items-center rounded-full bg-blue-400/15 text-[9px] text-blue-200">{n}</span>{t}</div>)}<div className="mt-5 rounded-lg border border-white/10 bg-white/[.03] p-3"><p className="text-[9px] text-slate-400">CANDIDATE CONTROL</p><p className="mt-2 text-xs leading-5 text-slate-200">Review every application before you submit.</p></div></div>
      <div className="space-y-3 rounded-xl bg-white/[.04] p-4"><div className="flex justify-between"><div><p className="text-[9px] font-bold tracking-[.14em] text-slate-400">APPLICATION REVIEW</p><h3 className="mt-2 text-sm font-semibold">Java Backend Developer</h3></div><span className="h-fit rounded-full bg-emerald-400/10 px-2 py-1 text-[9px] text-emerald-300">GOOD MATCH</span></div><p className="text-[10px] text-slate-400">Northstar Labs · Remote · Full time</p><div className="rounded-lg border border-white/10 bg-slate-950/50 p-3"><div className="flex justify-between text-[9px] text-slate-400"><span>Sample application draft</span><span>Version {version}</span></div>{editing ? <label className="mt-3 block text-[10px] text-slate-400">Draft text<textarea className="mt-2 min-h-24 w-full resize-y rounded-md border border-white/15 bg-slate-900 p-2 text-[10px] leading-5 text-slate-100 outline-none focus:border-blue-400" value={draft} onChange={event => { setDraft(event.target.value); setApproved(false) }} /></label> : <p className="mt-3 text-[10px] leading-5 text-slate-300">{draft}</p>}<p className="mt-3 text-[10px] leading-5 text-slate-400">Approval applies only to the version you reviewed.</p></div><div className="flex flex-wrap gap-2"><button type="button" onClick={() => editing ? saveDraft() : setEditing(true)} className="rounded-md border border-white/15 px-3 py-2 text-[9px] font-semibold text-slate-200 hover:bg-white/10">{editing ? 'Save draft' : 'Edit draft'}</button><button type="button" onClick={() => setApproved(true)} disabled={editing || approved} className="rounded-md bg-blue-500 px-3 py-2 text-[9px] font-semibold text-white hover:bg-blue-400 disabled:cursor-default disabled:opacity-60">{approved ? `Approved · v${version}` : `Approve v${version}`}</button>{approved && <p className="self-center text-[10px] text-emerald-300" role="status">Sample version {version} approved.</p>}</div></div>
    </div>
    <div className="flex items-center justify-between gap-3 px-3 pb-2"><p className="text-[9px] leading-4 text-slate-500">Interactive illustration · All sample changes stay in this browser and are not sent to an API.</p><button type="button" onClick={resetPreview} className="shrink-0 text-[9px] text-slate-400 underline decoration-white/20 underline-offset-2 hover:text-white">Reset</button></div>
  </div>
}
