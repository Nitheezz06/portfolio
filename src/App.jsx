import { useEffect, useState } from 'react'
import { motion, useScroll } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import { About, Skills, Projects, Achievements, Education, Vision } from './components/Sections'
import Contact from './components/Contact'
import Footer from './components/Footer'
export default function App() {
  const { scrollYProgress } = useScroll()
  const [top, setTop] = useState(false)
  useEffect(() => { const f = () => setTop(scrollY > 600); addEventListener('scroll', f); return () => removeEventListener('scroll', f) }, [])
  return (<>
    <motion.div style={{ scaleX: scrollYProgress }} className="fixed top-0 left-0 right-0 h-0.5 bg-lime origin-left z-[60]" />
    <Navbar /><main><Hero /><About /><Skills /><Projects /><Achievements /><Education /><Vision /><Contact /></main><Footer />
    {top && <button aria-label="Back to top" onClick={() => scrollTo({ top: 0 })} className="fixed bottom-6 right-6 z-50 w-11 h-11 rounded-full bg-lime text-ink font-bold">↑</button>}
  </>)
}
