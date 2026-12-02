import { motion } from 'framer-motion'
import { ArrowRight, Terminal } from 'lucide-react'
import { profile } from '../data/profile'
const up = i => ({ initial: { opacity: 0, y: 30 }, animate: { opacity: 1, y: 0 }, transition: { delay: i * 0.12, duration: 0.7 } })
export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden pt-20">
      <div className="absolute inset-0 grid-bg" aria-hidden />
      <div aria-hidden className="absolute -top-20 -left-20 w-[32rem] h-[32rem] rounded-full bg-cobalt/40 blur-[120px] animate-[drift_14s_ease-in-out_infinite]" />
      <div className="relative max-w-6xl mx-auto px-5 grid lg:grid-cols-2 gap-12 items-center w-full">
        <div>
          <motion.p {...up(0)} className="text-lime text-sm tracking-widest mb-4">BE CSE Student | Developer | AI Enthusiast</motion.p>
          <motion.h1 {...up(1)} className="text-5xl sm:text-7xl font-bold leading-none break-words">{profile.name}</motion.h1>
          <motion.p {...up(2)} className="mt-3 text-xl sm:text-2xl tracking-[0.25em] text-muted">FULL STACK DEVELOPER</motion.p>
          <motion.p {...up(3)} className="mt-4 font-display text-4xl sm:text-5xl font-bold text-lime">{profile.tagline}</motion.p>
          <motion.p {...up(4)} className="mt-6 text-muted max-w-md">Building digital experiences, exploring intelligent systems, and turning ideas into reality through code.</motion.p>
          <motion.div {...up(5)} className="mt-8 flex flex-wrap gap-4">
            <a href="#projects" className="btn bg-lime text-ink">Explore My Work <ArrowRight size={18} /></a>
            <a href="#contact" className="btn border border-white/20 hover:border-lime hover:text-lime">Let's Connect</a>
          </motion.div>
        </div>
        <motion.div {...up(3)} className="card p-0 overflow-hidden shadow-[0_0_80px_#0047AB55]" role="img" aria-label="Decorative code window">
          <div className="flex items-center gap-2 px-4 py-3 bg-panel border-b border-white/10 text-xs text-muted"><Terminal size={14} />nitheesh.js</div>
          <pre className="p-5 text-sm leading-7 overflow-x-auto font-mono"><code>{`const nitheesh = {
  role: "Full Stack Developer",
  status: "Learning & building",
  exploring: ["GenAI", "RAG", "AI Agents"],
  tagline: "`}<span className="text-lime">ON MY WAY.</span>{`"
};`}</code></pre>
        </motion.div>
      </div>
    </section>)
}
