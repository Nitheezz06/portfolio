import { profile } from '../data/profile'
export default function Footer() {
  return (<footer className="border-t border-white/10 py-10 text-center text-sm text-muted">
    <p className="font-display text-paper font-bold tracking-widest">{profile.name}</p><p className="text-lime">{profile.tagline}</p>
    <p className="mt-3 space-x-4"><a className="hover:text-lime" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
      {profile.linkedin && <a className="hover:text-lime" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
      {profile.email && <a className="hover:text-lime" href={'mailto:' + profile.email}>Email</a>}</p>
    <p className="mt-3">© {new Date().getFullYear()} {profile.name}. Designed and built with curiosity.</p></footer>)
}
