import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import SocialNavbar from './components/SocialNavbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Education from './components/Education';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Blog from './pages/Blog';
import PostDetail from './pages/PostDetail';
import { motion } from 'motion/react';

function MainLayout({ isDark, toggleDark }: { isDark: boolean; toggleDark: () => void }) {
  return (
    <div className={`flex h-screen selection:bg-primary/30 selection:text-primary overflow-hidden transition-colors duration-300 ${isDark ? 'bg-black text-slate-400' : 'bg-cream text-slate-900'}`}>
      <Navbar />
      <main id="main-content" className="flex-1 md:ml-[20%] md:mr-[1%] w-full md:w-[79%] h-screen overflow-y-auto snap-y snap-mandatory scroll-smooth">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col"
        >
          <div id="inicio" className="snap-start min-h-screen flex flex-col">
            <SocialNavbar isDark={isDark} toggleDark={toggleDark} />
            <Hero isDark={isDark} />
          </div>
          <About isDark={isDark} />
          <Skills isDark={isDark} />
          <Education isDark={isDark} />
          <Projects isDark={isDark} />
          <div className="snap-start min-h-screen flex flex-col">
            <Contact isDark={isDark} />
            <Footer isDark={isDark} />
          </div>
        </motion.div>
      </main>
      {/* Right Border for Asymmetry */}
      <div className="hidden md:block fixed right-0 top-0 h-screen w-[1%] bg-black border-l border-white/10 z-50" />
    </div>
  );
}

export default function App() {
  const [isDark, setIsDark] = useState(false);

  const toggleDark = () => setIsDark(!isDark);

  return (
    <Router>
      <Routes>
        <Route path="/portfolio.cv" element={<MainLayout isDark={isDark} toggleDark={toggleDark} />} />
        <Route path="/portfolio.cv/blog" element={
          <div className="flex h-screen overflow-hidden">
            <Navbar />
            <main className="flex-1 md:ml-[20%] md:mr-[1%] w-full md:w-[79%] h-screen overflow-y-auto">
              <Blog isDark={isDark} />
            </main>
            <div className="hidden md:block fixed right-0 top-0 h-screen w-[1%] bg-black border-l border-white/10 z-50" />
          </div>
        } />
        <Route path="/portfolio.cv/blog/:id" element={
          <div className="flex h-screen overflow-hidden">
            <Navbar />
            <main className="flex-1 md:ml-[20%] md:mr-[1%] w-full md:w-[79%] h-screen overflow-y-auto">
              <PostDetail isDark={isDark} />
            </main>
            <div className="hidden md:block fixed right-0 top-0 h-screen w-[1%] bg-black border-l border-white/10 z-50" />
          </div>
        } />
      </Routes>
    </Router>
  );
}
