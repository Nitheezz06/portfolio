import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { profile } from '../data/profile'
const links = ['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact']
export default function Navbar() {
  const [active, setActive] = useState('home'), [open, setOpen] = useState(false), [solid, setSolid] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    links.forEach(l => { const el = document.getElementById(l.toLowerCase()); el && io.observe(el) })
    const f = () => setSolid(scrollY > 20); addEventListener('scroll', f); return () => { io.disconnect(); removeEventListener('scroll', f) }
  }, [])
  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition ${solid ? 'bg-ink/80 backdrop-blur-md border-b border-white/10' : ''}`}>
      <nav aria-label="Main" className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
        <a href="#home" className="font-display font-bold tracking-widest">{profile.name}</a>
        <span className="hidden xl:flex items-center gap-2 text-xs text-muted"><i className="w-2 h-2 rounded-full bg-lime animate-pulse" />Currently building my future.</span>
        <ul className="hidden md:flex gap-6 text-sm">{links.map(l => (
          <li key={l} className="relative"><a href={`#${l.toLowerCase()}`} className={active === l.toLowerCase() ? 'text-lime' : 'text-muted hover:text-paper'}>{l}</a>
            {active === l.toLowerCase() && <motion.i layoutId="nav" className="absolute -bottom-1 left-0 right-0 h-0.5 bg-lime" />}</li>))}</ul>
        <button className="md:hidden" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </nav>
      <AnimatePresence>{open && <motion.ul initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="md:hidden bg-panel px-5 pb-4">
        {links.map(l => <li key={l}><a onClick={() => setOpen(false)} href={`#${l.toLowerCase()}`} className={`block py-3 ${active === l.toLowerCase() ? 'text-lime' : ''}`}>{l}</a></li>)}</motion.ul>}</AnimatePresence>
    </header>)
}
