import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import SceneCanvas from './three/SceneCanvas';
import Hero from './components/Hero';
import Projects from './components/Projects';
import About from './components/About';
import Contact from './components/Contact';
import { motion, useScroll, useSpring } from 'motion/react';

function MainLayout() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="relative min-h-screen bg-[#0D0014] selection:bg-[#FF4081] selection:text-white">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#FF4081] via-[#00FFFF] to-[#FFFF00] z-50 origin-left"
        style={{ scaleX }}
      />

      {/* Background Scene */}
      <SceneCanvas />

      {/* Content */}
      <main className="relative z-10">
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>

      {/* Noise Overlay */}
      <div className="fixed inset-0 pointer-events-none z-50 opacity-[0.03] mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
      
      {/* Grid Overlay */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-[0.05] bg-[linear-gradient(rgba(255,138,253,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,138,253,0.1)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainLayout />} />
      </Routes>
    </Router>
  );
}
