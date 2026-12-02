import { useState } from 'react'
import { Mail, Github, Linkedin } from 'lucide-react'
import { profile } from '../data/profile'
const empty = { name: '', email: '', subject: '', message: '' }
export default function Contact() {
  const [v, setV] = useState(empty), [err, setErr] = useState({}), [status, setStatus] = useState('')
  const validate = () => {
    const e = {}
    if (!v.name.trim()) e.name = 'Please enter your name.'
    if (!/^\S+@\S+\.\S+$/.test(v.email)) e.email = 'Please enter a valid email.'
    if (!v.subject.trim()) e.subject = 'Please enter a subject.'
    if (v.message.trim().length < 10) e.message = 'Message must be at least 10 characters.'
    return e
  }
  const submit = async ev => {
    ev.preventDefault(); const e = validate(); setErr(e); setStatus('')
    if (Object.keys(e).length) return
    if (!profile.formEndpoint) return setStatus('notset')
    setStatus('sending')
    try {
      const r = await fetch(profile.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(v) })
      if (!r.ok) throw 0; setStatus('ok'); setV(empty)
    } catch { setStatus('fail') }
  }
  const F = ({ k, label, area }) => { const P = area ? 'textarea' : 'input'; return (
    <div><label htmlFor={k} className="text-sm text-muted">{label}</label>
      <P id={k} rows={area ? 5 : undefined} type={k === 'email' ? 'email' : 'text'} value={v[k]} onChange={e => setV({ ...v, [k]: e.target.value })} aria-invalid={!!err[k]} aria-describedby={err[k] ? k + '-e' : undefined} required
        className="mt-1 w-full rounded-xl bg-panel border border-white/10 px-4 py-3 focus:border-lime outline-none" />
      {err[k] && <p id={k + '-e'} role="alert" className="text-sm text-lime mt-1">{err[k]}</p>}</div>) }
  const links = [[Mail, 'Email', profile.email && 'mailto:' + profile.email], [Github, 'GitHub', profile.github], [Linkedin, 'LinkedIn', profile.linkedin]].filter(l => l[2])
  return (
    <section id="contact" className="py-24"><div className="max-w-6xl mx-auto px-5 grid lg:grid-cols-2 gap-12">
      <div><p className="text-lime text-xs tracking-widest mb-2">CONTACT</p><h2 className="text-4xl sm:text-5xl font-bold">Let's Build Something.</h2>
        <p className="text-muted mt-3">Have an idea, opportunity, or project in mind? Let's connect.</p>
        <ul className="mt-8 space-y-3">{links.map(([I, t, h]) => <li key={t}><a href={h} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 hover:text-lime"><I size={18} />{t}</a></li>)}</ul></div>
      <form onSubmit={submit} noValidate className="card p-6 space-y-4">
        {F({k:'name',label:'Name'})}{F({k:'email',label:'Email'})}{F({k:'subject',label:'Subject'})}{F({k:'message',label:'Message',area:true})}
        <button disabled={status === 'sending'} className="btn bg-lime text-ink w-full justify-center">{status === 'sending' ? 'Sending…' : 'Send'}</button>
        <p role="status" className="text-sm">
          {status === 'ok' && <span className="text-lime">Message sent. Thank you!</span>}
          {status === 'fail' && <span className="text-lime">Could not send. Please try again later.</span>}
          {status === 'notset' && <span className="text-muted">The form isn't connected to an email service yet, so nothing was sent. See README to set it up.</span>}</p>
      </form></div></section>)
}
