import { useEffect, useMemo, useRef, useState } from 'react'
import { profile, badges, about, skills, projects, timeline, certifications, services } from './data/content'
import { apiUrl } from './api'
import './admin.css'

/* ---------- helpers ---------- */
const clone = (x) => JSON.parse(JSON.stringify(x))
const initial = () => clone({ profile, about, skills, projects, timeline, services, certifications, badges })
const f = (k, label, t = 'text', x = {}) => ({ k, label, t, ...x })
const generic = (u) => !u || u === 'https://github.com/' || u === '#'
const ago = (d) => {
  const m = Math.round((Date.now() - new Date(d)) / 60000)
  if (m < 1) return 'just now'
  if (m < 60) return `${m} min ago`
  if (m < 1440) return `${Math.round(m / 60)} h ago`
  if (m < 10080) return `${Math.round(m / 1440)} d ago`
  return new Date(d).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })
}

async function api(path, opts = {}, token) {
  const r = await fetch(apiUrl(path), { ...opts, headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) } })
  const d = await r.json().catch(() => ({}))
  if (!r.ok) throw Object.assign(new Error(d.error || 'Request failed'), { status: r.status })
  return d
}

/* ---------- icons ---------- */
const PATHS = {
  grid: 'M3 3h7v7H3z M14 3h7v7h-7z M14 14h7v7h-7z M3 14h7v7H3z',
  user: 'M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2 M12 11a4 4 0 100-8 4 4 0 000 8z',
  info: 'M12 22a10 10 0 100-20 10 10 0 000 20z M12 16v-4 M12 8h.01',
  bolt: 'M13 2L3 14h9l-1 8 10-12h-9z',
  folder: 'M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z',
  clock: 'M12 22a10 10 0 100-20 10 10 0 000 20z M12 7v5l3 2',
  briefcase: 'M3 8h18v12H3z M8 8V5a1 1 0 011-1h6a1 1 0 011 1v3 M3 13h18',
  award: 'M12 15a6 6 0 100-12 6 6 0 000 12z M8.5 14L7 22l5-3 5 3-1.5-8',
  tag: 'M20.6 13.4l-7.2 7.2a2 2 0 01-2.8 0L3 13V3h10l7.6 7.6a2 2 0 010 2.8z M7.5 7.5h.01',
  mail: 'M3 5h18v14H3z M3 6l9 7 9-7',
  external: 'M14 4h6v6 M20 4l-9 9 M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5',
  sun: 'M12 17a5 5 0 100-10 5 5 0 000 10z M12 1v2 M12 21v2 M4.2 4.2l1.4 1.4 M18.4 18.4l1.4 1.4 M1 12h2 M21 12h2 M4.2 19.8l1.4-1.4 M18.4 5.6l1.4-1.4',
  moon: 'M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z',
  logout: 'M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4 M16 17l5-5-5-5 M21 12H9',
  menu: 'M4 6h16 M4 12h16 M4 18h16',
  close: 'M6 6l12 12 M18 6L6 18',
  plus: 'M12 5v14 M5 12h14',
  trash: 'M3 6h18 M8 6V4h8v2 M6 6l1 14h10l1-14',
  up: 'M18 15l-6-6-6 6',
  down: 'M6 9l6 6 6-6',
  check: 'M20 6L9 17l-5-5',
  save: 'M5 3h11l3 3v15H5z M8 3v6h8V3 M8 21v-7h8v7',
  eye: 'M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z M12 15a3 3 0 100-6 3 3 0 000 6z',
  eyeoff: 'M17.9 17.9A10.9 10.9 0 0112 20C5 20 1 12 1 12a18.5 18.5 0 015.1-5.9 M9.9 4.2A9.1 9.1 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.2 3.2 M1 1l22 22',
  alert: 'M12 9v4 M12 17h.01 M10.3 3.9L1.8 18a2 2 0 001.7 3h17a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z',
  undo: 'M3 7v6h6 M3 13a9 9 0 103-7.7L3 8',
  lock: 'M5 11h14v10H5z M8 11V7a4 4 0 018 0v4',
  inbox: 'M22 12h-6l-2 3h-4l-2-3H2 M5.5 5.1L2 12v6a2 2 0 002 2h16a2 2 0 002-2v-6l-3.5-6.9a2 2 0 00-1.8-1.1H7.3a2 2 0 00-1.8 1.1z',
}
function Ic({ n, s = 18 }) {
  return <svg className="ic" width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={PATHS[n]} /></svg>
}

/* ---------- what can be edited ---------- */
const SCHEMA = {
  profile: { label: 'Profile', icon: 'user', desc: 'Your name, role, contact details and links. Shown in the hero, contact section and footer.', type: 'object', fields: [
    f('name', 'Full name'), f('first', 'First name', 'text', { hint: 'Used in the hero greeting' }), f('role', 'Role'), f('tagline', 'Footer tagline'),
    f('intro', 'Hero intro', 'area'), f('email', 'Email'), f('phone', 'Phone'), f('location', 'Location'),
    f('linkedin', 'LinkedIn URL'), f('github', 'GitHub URL', 'text', { hint: 'e.g. https://github.com/your-username' }),
    f('resume', 'Resume link', 'text', { hint: '/Khushi_Kesharwani_Resume.pdf or a full URL' }), f('photo', 'Photo link', 'text', { hint: '/profile.jpg or an image URL' }),
  ] },
  about: { label: 'About', icon: 'info', desc: 'Your story and the animated numbers in the About section.', type: 'object', fields: [
    f('text', 'Paragraphs', 'strings', { area: true }),
    f('stats', 'Stats', 'list', { noun: 'stat', blank: { value: 0, suffix: '+', label: '' }, sub: (it) => `${it.value}${it.suffix || ''}`, fields: [f('value', 'Number', 'number'), f('suffix', 'Suffix', 'text', { hint: 'e.g. + or + yr' }), f('label', 'Label')] }),
  ] },
  skills: { label: 'Skills', icon: 'bolt', desc: 'Skill groups, each skill with a level from 0 to 100.', type: 'list', noun: 'category', blank: { title: '', items: [] }, sub: (it) => `${(it.items || []).length} skills`, fields: [f('title', 'Category'), f('items', 'Skills', 'skills')] },
  projects: { label: 'Projects', icon: 'folder', desc: 'Your selected work. Mark one project as featured to show it large.', type: 'list', noun: 'project', blank: { title: '', featured: false, kind: 'code', description: '', tech: [], github: '', live: '', image: '' }, sub: (it) => (it.tech || []).join(' · '), fields: [
    f('title', 'Title'), f('featured', 'Featured project', 'bool', { hint: 'Shown large. Use for one project only.' }),
    f('description', 'Description', 'area'), f('tech', 'Technologies', 'csv', { hint: 'Comma separated' }),
    f('github', 'GitHub URL'), f('live', 'Live demo URL'), f('image', 'Screenshot link', 'text', { hint: 'Optional. An image URL or /file in public' }),
    f('kind', 'Preview style (when no screenshot)', 'select', { opts: ['dashboard', 'list', 'shop', 'code'] }),
  ] },
  timeline: { label: 'Journey', icon: 'clock', desc: 'Work experience and education, newest first.', type: 'list', noun: 'entry', blank: { when: '', title: '', place: '', type: 'work', text: '' }, sub: (it) => [it.place, it.when].filter(Boolean).join(' · '), fields: [
    f('title', 'Title'), f('place', 'Company or college'), f('when', 'Dates', 'text', { hint: 'e.g. Aug 2025 – Present' }),
    f('type', 'Type', 'select', { opts: ['work', 'edu'] }), f('text', 'Description', 'area'),
  ] },
  services: { label: 'Services', icon: 'briefcase', desc: 'What you offer to employers and clients.', type: 'list', noun: 'service', blank: { title: '', text: '', icon: 'layers' }, sub: (it) => it.text, fields: [
    f('title', 'Title'), f('text', 'Description', 'area'), f('icon', 'Icon', 'select', { opts: ['layers', 'react', 'server', 'device'] }),
  ] },
  certifications: { label: 'Certifications', icon: 'award', desc: 'Courses, workshops and certificates.', type: 'strings' },
  badges: { label: 'Hero badges', icon: 'tag', desc: 'The floating chips around your photo in the hero.', type: 'strings' },
}
const NAV = [
  { group: 'Dashboard', items: ['overview'] },
  { group: 'Website content', items: ['profile', 'about', 'skills', 'projects', 'timeline', 'services', 'certifications', 'badges'] },
  { group: 'Inbox', items: ['messages'] },
]
const META = { overview: { label: 'Overview', icon: 'grid' }, messages: { label: 'Messages', icon: 'mail', desc: 'Messages sent from the contact form on your website.' } }
const meta = (t) => META[t] || SCHEMA[t]

/* ---------- form controls ---------- */
function Csv({ value = [], onChange }) {
  const ref = useRef(null)
  const [text, setText] = useState(value.join(', '))
  useEffect(() => { if (document.activeElement !== ref.current) setText(value.join(', ')) }, [value])
  return <input ref={ref} value={text} onChange={(e) => { setText(e.target.value); onChange(e.target.value.split(',').map((s) => s.trim()).filter(Boolean)) }} />
}

function Strings({ items, onChange, area, noun = 'item' }) {
  const set = (i, v) => onChange(items.map((x, j) => (j === i ? v : x)))
  return (
    <div className="stack">
      {items.map((s, i) => (
        <div className="row" key={i}>
          {area ? <textarea rows="4" value={s} onChange={(e) => set(i, e.target.value)} /> : <input value={s} onChange={(e) => set(i, e.target.value)} />}
          <button type="button" className="ib danger" onClick={() => onChange(items.filter((_, j) => j !== i))} aria-label="Remove" title="Remove"><Ic n="trash" s={16} /></button>
        </div>
      ))}
      <button type="button" className="ab soft" onClick={() => onChange([...items, ''])}><Ic n="plus" s={16} /> Add {noun}</button>
    </div>
  )
}

function SkillItems({ items, onChange }) {
  const set = (i, v) => onChange(items.map((x, j) => (j === i ? v : x)))
  return (
    <div className="stack">
      {items.map(([n, l], i) => (
        <div className="row skill-row" key={i}>
          <input value={n} placeholder="Skill name" onChange={(e) => set(i, [e.target.value, l])} />
          <input className="range" type="range" min="0" max="100" value={l} style={{ '--v': `${l}%` }} onChange={(e) => set(i, [n, Number(e.target.value)])} aria-label={`${n} level`} />
          <span className="lvl">{l}</span>
          <button type="button" className="ib danger" onClick={() => onChange(items.filter((_, j) => j !== i))} aria-label="Remove skill" title="Remove"><Ic n="trash" s={16} /></button>
        </div>
      ))}
      <button type="button" className="ab soft" onClick={() => onChange([...items, ['', 70]])}><Ic n="plus" s={16} /> Add skill</button>
    </div>
  )
}

function ListEditor({ items, onChange, blank, fields, noun = 'item', sub }) {
  const [open, setOpen] = useState(items.length <= 1 ? 0 : -1)
  const set = (i, v) => onChange(items.map((x, j) => (j === i ? v : x)))
  const move = (i, d) => {
    const j = i + d
    if (j < 0 || j >= items.length) return
    const a = [...items];[a[i], a[j]] = [a[j], a[i]]
    onChange(a)
    if (open === i) setOpen(j); else if (open === j) setOpen(i)
  }
  return (
    <div className="stack">
      {items.map((it, i) => {
        const isOpen = open === i
        const s = sub ? sub(it) : ''
        return (
          <div className={`item ${isOpen ? 'open' : ''}`} key={i}>
            <div className="item-head">
              <button type="button" className="item-toggle" onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen}>
                <span className="idx">{i + 1}</span>
                <span className="item-t"><b>{it.title || it.label || `New ${noun}`}</b>{s ? <small>{s}</small> : null}</span>
                <span className="chev">{isOpen ? 'Close' : 'Edit'}</span>
              </button>
              <span className="item-acts">
                <button type="button" className="ib" disabled={i === 0} onClick={() => move(i, -1)} aria-label="Move up" title="Move up"><Ic n="up" s={16} /></button>
                <button type="button" className="ib" disabled={i === items.length - 1} onClick={() => move(i, 1)} aria-label="Move down" title="Move down"><Ic n="down" s={16} /></button>
                <button type="button" className="ib danger" onClick={() => { if (window.confirm(`Remove this ${noun}?`)) { onChange(items.filter((_, j) => j !== i)); setOpen(-1) } }} aria-label="Remove" title="Remove"><Ic n="trash" s={16} /></button>
              </span>
            </div>
            {isOpen && <div className="item-body"><Fields fields={fields} value={it} onChange={(v) => set(i, v)} /></div>}
          </div>
        )
      })}
      <button type="button" className="ab soft" onClick={() => { onChange([...items, clone(blank)]); setOpen(items.length) }}><Ic n="plus" s={16} /> Add {noun}</button>
    </div>
  )
}

function Field({ f: fd, value, onChange }) {
  const full = ['area', 'strings', 'skills', 'list', 'bool'].includes(fd.t)
  const cls = `fld${full ? ' full' : ''}`
  const lbl = <span className="lbl">{fd.label}</span>
  const hint = fd.hint ? <small className="hint">{fd.hint}</small> : null
  switch (fd.t) {
    case 'area': return <label className={cls}>{lbl}<textarea rows="4" value={value ?? ''} onChange={(e) => onChange(e.target.value)} />{hint}</label>
    case 'number': return <label className={cls}>{lbl}<input type="number" value={value ?? ''} onChange={(e) => onChange(e.target.value === '' ? 0 : Number(e.target.value))} />{hint}</label>
    case 'bool': return (
      <label className={`${cls} switch-row`}>
        <span><b>{fd.label}</b>{hint}</span>
        <span className="switch"><input type="checkbox" checked={!!value} onChange={(e) => onChange(e.target.checked)} /><i /></span>
      </label>
    )
    case 'select': return <label className={cls}>{lbl}<span className="sel"><select value={value ?? fd.opts[0]} onChange={(e) => onChange(e.target.value)}>{fd.opts.map((o) => <option key={o}>{o}</option>)}</select></span>{hint}</label>
    case 'csv': return <label className={cls}>{lbl}<Csv value={value || []} onChange={onChange} />{hint}</label>
    case 'strings': return <div className={cls}>{lbl}<Strings items={value || []} onChange={onChange} area={fd.area} noun="paragraph" /></div>
    case 'skills': return <div className={cls}>{lbl}<SkillItems items={value || []} onChange={onChange} /></div>
    case 'list': return <div className={cls}>{lbl}<ListEditor items={value || []} onChange={onChange} blank={fd.blank} fields={fd.fields} noun={fd.noun} sub={fd.sub} /></div>
    default: return <label className={cls}>{lbl}<input value={value ?? ''} onChange={(e) => onChange(e.target.value)} />{hint}</label>
  }
}
function Fields({ fields, value, onChange }) {
  return <div className="fields">{fields.map((fd) => <Field key={fd.k} f={fd} value={value[fd.k]} onChange={(v) => onChange({ ...value, [fd.k]: v })} />)}</div>
}

/* ---------- pages ---------- */
function Overview({ data, msgs, go }) {
  const skillCount = data.skills.reduce((n, c) => n + (c.items || []).length, 0)
  const stats = [
    ['folder', 'Projects', data.projects.length, 'projects', 'c1'],
    ['bolt', 'Skills', skillCount, 'skills', 'c2'],
    ['award', 'Certifications', data.certifications.length, 'certifications', 'c3'],
    ['mail', 'Messages', msgs ? msgs.length : '–', 'messages', 'c4'],
  ]
  const todo = []
  if (generic(data.profile.github)) todo.push(['profile', 'Add your GitHub profile link'])
  const bad = data.projects.filter((p) => generic(p.github) || generic(p.live)).length
  if (bad) todo.push(['projects', `${bad} project${bad > 1 ? 's' : ''} still use placeholder GitHub or live links`])
  const recent = (msgs || []).slice(0, 3)
  return (
    <div className="ov">
      <div className="kpi-grid">
        {stats.map(([ic, label, n, tab, c]) => (
          <button type="button" className={`kpi ${c}`} key={label} onClick={() => go(tab)}>
            <span className="kpi-ic"><Ic n={ic} s={20} /></span>
            <b>{n}</b><span>{label}</span>
          </button>
        ))}
      </div>
      <div className="ov-grid">
        <section className="panel">
          <h3>Needs your attention</h3>
          {todo.length === 0 ? (
            <p className="ok-line"><Ic n="check" s={18} /> Everything looks good. Your links are filled in.</p>
          ) : (
            <ul className="todo">{todo.map(([tab, t]) => <li key={t}><Ic n="alert" s={18} /><span>{t}</span><button type="button" className="ab soft sm" onClick={() => go(tab)}>Fix</button></li>)}</ul>
          )}
          <h3 className="mt">Quick actions</h3>
          <div className="quick">
            <button type="button" className="ab soft" onClick={() => go('projects')}><Ic n="folder" s={16} /> Edit projects</button>
            <button type="button" className="ab soft" onClick={() => go('profile')}><Ic n="user" s={16} /> Edit profile</button>
            <button type="button" className="ab soft" onClick={() => go('skills')}><Ic n="bolt" s={16} /> Edit skills</button>
            <a className="ab soft" href="/" target="_blank" rel="noreferrer"><Ic n="external" s={16} /> Open website</a>
          </div>
        </section>
        <section className="panel">
          <div className="panel-h"><h3>Latest messages</h3><button type="button" className="link" onClick={() => go('messages')}>View all</button></div>
          {!msgs ? <p className="muted">Loading…</p> : recent.length === 0 ? <p className="muted">No messages yet. They will show up here when someone uses your contact form.</p> : (
            <ul className="mini-msgs">{recent.map((m) => <li key={m._id}><span className="uav">{(m.name || '?')[0].toUpperCase()}</span><div><b>{m.name}</b><small>{ago(m.createdAt)}</small><p>{m.message}</p></div></li>)}</ul>
          )}
          <p className="tip"><b>Tip:</b> press <kbd>Ctrl</kbd> + <kbd>S</kbd> to save quickly.</p>
        </section>
      </div>
    </div>
  )
}

function Inbox({ msgs, onDelete }) {
  if (!msgs) return <div className="panel"><p className="muted">Loading messages…</p></div>
  if (!msgs.length) return (
    <div className="panel empty"><span className="empty-ic"><Ic n="inbox" s={30} /></span><h3>No messages yet</h3><p className="muted">When a visitor uses the contact form on your website, their message will appear here.</p></div>
  )
  return (
    <div className="stack">
      {msgs.map((m) => (
        <article className="panel msg-card" key={m._id}>
          <span className="uav lg">{(m.name || '?')[0].toUpperCase()}</span>
          <div className="msg-main">
            <div className="msg-top"><b>{m.name}</b><small>{ago(m.createdAt)}</small></div>
            <a className="msg-mail" href={`mailto:${m.email}`}>{m.email}</a>
            <p className="msg-text">{m.message}</p>
            <div className="msg-acts">
              <a className="ab soft sm" href={`mailto:${m.email}?subject=${encodeURIComponent('Re: your message')}`}><Ic n="mail" s={15} /> Reply</a>
              <button type="button" className="ab ghost-danger sm" onClick={() => onDelete(m._id)}><Ic n="trash" s={15} /> Delete</button>
            </div>
          </div>
        </article>
      ))}
    </div>
  )
}

function Login({ onToken, theme }) {
  const [pw, setPw] = useState('')
  const [show, setShow] = useState(false)
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const submit = async (e) => {
    e.preventDefault(); setErr(''); setBusy(true)
    try { const { token } = await api('/api/login', { method: 'POST', body: JSON.stringify({ password: pw }) }); sessionStorage.setItem('kk_token', token); onToken(token) }
    catch (e2) { setErr(e2.message) } finally { setBusy(false) }
  }
  return (
    <div className="adm-app login" data-theme={theme}>
      <section className="login-art" aria-hidden="true">
        <span className="blob b1" /><span className="blob b2" /><span className="blob b3" />
        <div className="brand"><span className="adm-logo">KK</span><b>Portfolio Admin</b></div>
        <div className="art-copy">
          <h2>Your portfolio,<br />fully in your control.</h2>
          <ul>
            <li><Ic n="check" s={16} /> Edit every section live</li>
            <li><Ic n="check" s={16} /> Read contact-form messages</li>
            <li><Ic n="check" s={16} /> Protected by a private password</li>
          </ul>
        </div>
      </section>
      <main className="login-pane">
        <form className="login-card" onSubmit={submit}>
          <span className="lock"><Ic n="lock" s={22} /></span>
          <h1>Welcome back</h1>
          <p className="muted">Enter your admin password to manage your website.</p>
          <label className="fld"><span className="lbl">Password</span>
            <span className="pw">
              <input type={show ? 'text' : 'password'} value={pw} onChange={(e) => setPw(e.target.value)} autoFocus required autoComplete="current-password" placeholder="••••••••" />
              <button type="button" className="ib" onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'}><Ic n={show ? 'eyeoff' : 'eye'} s={18} /></button>
            </span>
          </label>
          <p className="err" role="alert">{err}</p>
          <button className="ab primary block" type="submit" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
          <a className="back" href="/">← Back to website</a>
        </form>
      </main>
    </div>
  )
}

/* ---------- app ---------- */
export default function Admin() {
  const [token, setToken] = useState(() => sessionStorage.getItem('kk_token') || '')
  const [data, setData] = useState(null)
  const [saved, setSaved] = useState('')
  const [loadErr, setLoadErr] = useState('')
  const [msgs, setMsgs] = useState(null)
  const [tab, setTab] = useState('overview')
  const [navOpen, setNavOpen] = useState(false)
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState(null)
  const [theme, setTheme] = useState(() => { try { return localStorage.getItem('kk_admin_theme') || 'light' } catch { return 'light' } })

  const snap = useMemo(() => (data ? JSON.stringify(data) : ''), [data])
  const dirty = !!data && snap !== saved
  const notify = (type, text) => setToast({ type, text, id: Date.now() })
  const logout = () => { sessionStorage.removeItem('kk_token'); setToken(''); setData(null); setMsgs(null) }
  const toggleTheme = () => { const t = theme === 'light' ? 'dark' : 'light'; setTheme(t); try { localStorage.setItem('kk_admin_theme', t) } catch { /* ignore */ } }
  const go = (t) => { setTab(t); setNavOpen(false); window.scrollTo({ top: 0 }) }

  useEffect(() => {
    document.title = 'Admin | Portfolio'
    const m = document.createElement('meta'); m.name = 'robots'; m.content = 'noindex'; document.head.appendChild(m)
    return () => m.remove()
  }, [])

  // Always edit what is really saved in the database, never the starter text.
  const loadData = () => {
    setLoadErr(''); setData(null)
    api('/api/content').then((d) => { const merged = { ...initial(), ...d }; setData(merged); setSaved(JSON.stringify(merged)) })
      .catch(() => setLoadErr('Could not reach the server. If it is on free hosting it may be waking up: wait a minute and retry.'))
  }
  const loadMsgs = () => api('/api/messages', {}, token).then(setMsgs).catch((e) => { if (e.status === 401) logout(); else setMsgs([]) })
  useEffect(() => { if (token) { loadData(); loadMsgs() } }, [token])

  const save = async () => {
    if (!dirty || saving) return
    setSaving(true)
    try { await api('/api/content', { method: 'PUT', body: JSON.stringify(data) }, token); setSaved(snap); notify('ok', 'Saved. Your live website is updated.') }
    catch (e) { if (e.status === 401) { logout() } else notify('err', `Could not save: ${e.message}`) }
    finally { setSaving(false) }
  }
  const discard = () => { if (window.confirm('Discard all unsaved changes?')) setData(JSON.parse(saved)) }
  const delMsg = async (id) => { if (window.confirm('Delete this message?')) { try { await api(`/api/messages/${id}`, { method: 'DELETE' }, token); loadMsgs(); notify('ok', 'Message deleted.') } catch { notify('err', 'Could not delete the message.') } } }

  const saveRef = useRef(save); saveRef.current = save
  useEffect(() => {
    const onKey = (e) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') { e.preventDefault(); saveRef.current() } }
    window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey)
  }, [])
  useEffect(() => {
    if (!dirty) return
    const warn = (e) => { e.preventDefault(); e.returnValue = '' }
    window.addEventListener('beforeunload', warn); return () => window.removeEventListener('beforeunload', warn)
  }, [dirty])
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(null), 3800); return () => clearTimeout(t) }, [toast])

  if (!token) return <Login onToken={setToken} theme={theme} />
  if (loadErr) return (
    <div className="adm-app login" data-theme={theme}><main className="login-pane solo"><div className="login-card">
      <span className="lock warn"><Ic n="alert" s={22} /></span><h1>Can't load your content</h1><p className="err" role="alert">{loadErr}</p>
      <button className="ab primary block" onClick={loadData}>Retry</button><button className="ab soft block" onClick={logout}>Log out</button>
    </div></main></div>
  )
  if (!data) return <div className="adm-app login" data-theme={theme}><main className="login-pane solo"><div className="loader" role="status" aria-label="Loading" /></main></div>

  const m = meta(tab)
  const s = SCHEMA[tab]
  const editing = tab !== 'overview' && tab !== 'messages'
  const title = tab === 'overview' ? `Welcome back, ${data.profile.first || 'there'}` : m.label
  const desc = tab === 'overview' ? new Date().toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) : m.desc

  return (
    <div className="adm-app" data-theme={theme}>
      <aside className={`side ${navOpen ? 'open' : ''}`}>
        <div className="brand"><span className="adm-logo">KK</span><div><b>Portfolio Admin</b><small>Khushi Kesharwani</small></div>
          <button type="button" className="ib side-x" onClick={() => setNavOpen(false)} aria-label="Close menu"><Ic n="close" s={18} /></button></div>
        <nav aria-label="Sections">
          {NAV.map((g) => (
            <div className="nav-group" key={g.group}>
              <span className="nav-label">{g.group}</span>
              {g.items.map((t) => (
                <button type="button" key={t} className={`nav-item ${tab === t ? 'on' : ''}`} onClick={() => go(t)} aria-current={tab === t ? 'page' : undefined}>
                  <Ic n={meta(t).icon} s={18} /><span>{meta(t).label}</span>
                  {t === 'messages' && msgs && msgs.length > 0 && <em className="badge">{msgs.length}</em>}
                </button>
              ))}
            </div>
          ))}
        </nav>
        <div className="side-foot">
          <a className="nav-item" href="/" target="_blank" rel="noreferrer"><Ic n="external" s={18} /><span>View website</span></a>
          <button type="button" className="nav-item" onClick={toggleTheme}><Ic n={theme === 'light' ? 'moon' : 'sun'} s={18} /><span>{theme === 'light' ? 'Dark mode' : 'Light mode'}</span></button>
          <button type="button" className="nav-item" onClick={logout}><Ic n="logout" s={18} /><span>Log out</span></button>
        </div>
      </aside>
      {navOpen && <div className="scrim" onClick={() => setNavOpen(false)} />}

      <div className="main">
        <header className="top">
          <button type="button" className="ib menu-btn" onClick={() => setNavOpen(true)} aria-label="Open menu"><Ic n="menu" s={20} /></button>
          <div className="top-t"><h1>{title}</h1><p>{desc}</p></div>
          {editing && (
            <div className="top-acts">
              {dirty && <span className="chip warn"><i />Unsaved changes</span>}
              <button type="button" className="ab primary" onClick={save} disabled={!dirty || saving}><Ic n={dirty ? 'save' : 'check'} s={17} />{saving ? 'Saving…' : dirty ? 'Save changes' : 'All saved'}</button>
            </div>
          )}
        </header>

        <div className="page" key={tab}>
          {tab === 'overview' && <Overview data={data} msgs={msgs} go={go} />}
          {tab === 'messages' && <Inbox msgs={msgs} onDelete={delMsg} />}
          {editing && (
            <div className="panel">
              {s.type === 'object' && <Fields fields={s.fields} value={data[tab]} onChange={(v) => setData({ ...data, [tab]: v })} />}
              {s.type === 'strings' && <Strings items={data[tab]} onChange={(v) => setData({ ...data, [tab]: v })} noun="entry" />}
              {s.type === 'list' && <ListEditor items={data[tab]} blank={s.blank} fields={s.fields} noun={s.noun} sub={s.sub} onChange={(v) => setData({ ...data, [tab]: v })} />}
            </div>
          )}
        </div>

        {dirty && (
          <div className="savebar" role="region" aria-label="Unsaved changes">
            <span><Ic n="alert" s={18} /> You have unsaved changes</span>
            <div><button type="button" className="ab ghost sm" onClick={discard}><Ic n="undo" s={15} /> Discard</button>
              <button type="button" className="ab primary sm" onClick={save} disabled={saving}><Ic n="save" s={15} /> {saving ? 'Saving…' : 'Save changes'}</button></div>
          </div>
        )}
      </div>

      {toast && <div className={`toast ${toast.type}`} role="status" key={toast.id}><Ic n={toast.type === 'ok' ? 'check' : 'alert'} s={18} />{toast.text}</div>}
    </div>
  )
}
