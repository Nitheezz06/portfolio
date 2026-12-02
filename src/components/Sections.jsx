import { useState } from 'react'
import { motion } from 'framer-motion'
import { Github, ExternalLink, GraduationCap, Code2, Brain, Rocket, Award } from 'lucide-react'
import { skills } from '../data/skills'
import { projects } from '../data/projects'
import { achievements } from '../data/profile'

const reveal = { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-60px' }, transition: { duration: 0.6 } }
const Sec = ({ id, label, title, sub, children, className = '' }) => (
  <section id={id} className={`relative py-24 ${className}`}><div className="max-w-6xl mx-auto px-5">
    <motion.div {...reveal} className="mb-12"><p className="text-lime text-xs tracking-widest mb-2">{label}</p>
      <h2 className="text-4xl sm:text-5xl font-bold">{title}</h2>{sub && <p className="text-muted mt-3 max-w-xl">{sub}</p>}</motion.div>{children}</div></section>)

export const About = () => (
  <Sec id="about" label="ABOUT" title="More Than Just Code.">
    <div className="grid lg:grid-cols-5 gap-6">
      <motion.div {...reveal} className="card p-8 lg:col-span-3 space-y-4 text-muted">
        <p>I'm a second-year BE Computer Science and Engineering student at Sri Shakthi Institute of Engineering and Technology, passionate about programming, technology, and learning new things.</p>
        <p>I enjoy solving problems and building applications, especially where software development meets Full Stack Development, Artificial Intelligence, Generative AI, RAG, and AI Agents.</p>
        <p className="text-paper">I believe every great product starts with curiosity, consistent learning, and the courage to build.</p>
        <p className="font-display text-2xl text-lime font-bold">ON MY WAY.</p>
      </motion.div>
      <div className="lg:col-span-2 grid sm:grid-cols-2 lg:grid-cols-1 gap-4">
        {[[GraduationCap, 'Currently studying BE CSE'], [Code2, 'Focused on Full Stack Development'], [Brain, 'Exploring AI and intelligent systems'], [Rocket, 'Building projects and learning continuously']].map(([I, t], i) => (
          <motion.div key={t} {...reveal} transition={{ delay: i * 0.08 }} className="card p-4 flex items-center gap-3"><I className="text-lime shrink-0" size={20} /><span className="text-sm">{t}</span></motion.div>))}
      </div>
    </div>
  </Sec>)

export const Skills = () => (
  <Sec id="skills" label="SKILLS" title="My Tech Stack" sub="Tools I work with and am continuously learning." className="bg-panel/50">
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {Object.entries(skills).map(([cat, list], i) => (
        <motion.div key={cat} {...reveal} transition={{ delay: i * 0.07 }} className="card p-6">
          <h3 className="text-lime text-sm tracking-widest mb-4">{cat.toUpperCase()}</h3>
          <ul className="flex flex-wrap gap-2">{list.map(s => <li key={s} className="px-3 py-1.5 text-sm rounded-full border border-cobalt/60 bg-cobalt/10 hover:border-lime hover:text-lime transition">{s}</li>)}</ul>
        </motion.div>))}
    </div>
  </Sec>)

export function Projects() {
  const cats = ['All', ...new Set(projects.map(p => p.category))], [f, setF] = useState('All')
  const list = projects.filter(p => f === 'All' || p.category === f)
  return (
    <Sec id="projects" label="PROJECTS" title="Things I've Built." sub="Experiments, ideas, and applications built through curiosity and code.">
      <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2 mb-8">{cats.map(c => (
        <button key={c} aria-pressed={f === c} onClick={() => setF(c)} className={`px-4 py-2 rounded-full text-sm border ${f === c ? 'bg-lime text-ink border-lime' : 'border-white/15 text-muted hover:text-paper'}`}>{c}</button>))}</div>
      <div className="grid md:grid-cols-2 gap-6">{list.map(p => (
        <motion.article layout key={p.title} {...reveal} className={`card overflow-hidden hover:-translate-y-1 ${p.featured && f === 'All' ? 'md:col-span-2' : ''}`}>
          <div aria-hidden className="h-40 relative bg-gradient-to-br from-cobalt/50 to-ink grid place-items-center"><span className="font-display text-5xl font-bold text-lime/80">{p.title.split(' ').map(w => w[0]).join('')}</span></div>
          <div className="p-6">
            <p className="text-xs text-lime tracking-widest mb-1">{p.category.toUpperCase()}</p>
            <h3 className="text-2xl font-bold">{p.title}</h3><p className="text-muted mt-2">{p.desc}</p>
            <ul className="flex flex-wrap gap-2 mt-4">{p.tech.map(t => <li key={t} className="text-xs px-2.5 py-1 rounded-full bg-white/5">{t}</li>)}</ul>
            <div className="flex gap-3 mt-5">
              <a href={p.github} target="_blank" rel="noreferrer" className="btn !py-2 border border-white/20 hover:border-lime hover:text-lime"><Github size={16} />GitHub</a>
              {p.live && <a href={p.live} target="_blank" rel="noreferrer" className="btn !py-2 bg-lime text-ink"><ExternalLink size={16} />Live Demo</a>}
            </div></div>
        </motion.article>))}</div>
    </Sec>)
}

export const Achievements = () => (
  <Sec id="experience" label="EXPERIENCE" title="Milestones Along the Way." className="bg-panel/50">
    <ol className="border-l border-cobalt/60 ml-3 space-y-6">{achievements.map((a, i) => (
      <motion.li key={a.title} {...reveal} transition={{ delay: i * 0.1 }} className="relative pl-8">
        <i className="absolute -left-[7px] top-6 w-3 h-3 rounded-full bg-lime" />
        <div className="card p-6"><p className="text-xs text-lime tracking-widest flex items-center gap-2"><Award size={14} />{a.tag.toUpperCase()}</p>
          <h3 className="text-xl font-bold mt-1">{a.title}</h3><p className="text-muted mt-1">{a.text}</p></div></motion.li>))}</ol>
  </Sec>)

export const Education = () => (
  <Sec id="education" label="EDUCATION" title="My Learning Journey.">
    <motion.div {...reveal} className="card p-8 flex gap-5 items-start max-w-2xl">
      <GraduationCap className="text-lime shrink-0" size={32} />
      <div><h3 className="text-xl font-bold">Sri Shakthi Institute of Engineering and Technology</h3>
        <p className="text-muted mt-1">BE Computer Science and Engineering</p><p className="text-lime text-sm mt-2">2nd Year · In progress</p></div>
    </motion.div>
  </Sec>)

export const Vision = () => (
  <section className="relative py-32 overflow-hidden text-center">
    <div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,#0047AB66,transparent_65%)]" />
    <motion.div {...reveal} className="relative max-w-3xl mx-auto px-5">
      <p className="text-lime text-xs tracking-widest mb-3">CAREER VISION</p>
      <h2 className="text-4xl sm:text-6xl font-bold">Think Big. <span className="text-lime">Build Bigger.</span></h2>
      <p className="mt-6 text-muted">My goal is to build meaningful technology, create innovative products, and turn ambitious ideas into reality.</p>
      <p className="mt-4 text-paper">My long-term ambition is to become a trillionaire through technology and entrepreneurship, and I'm putting in the work, one project at a time.</p>
    </motion.div>
  </section>)
