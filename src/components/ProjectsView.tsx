import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { ArrowLeft, ArrowUpRight, Github, Sun, Moon } from 'lucide-react';
import { ALL_PROJECTS } from '../data/projectsData';
import { GlowingEffect } from './ui/glowing-effect';
import { renderTechIcon } from './PopularCourses';

function getTechColor(tech: string) {
  const t = tech.toLowerCase();
  if (t.includes('react')) return 'hover:text-[#61dafb] hover:drop-shadow-[0_0_15px_rgba(97,218,251,0.6)]';
  if (t.includes('html')) return 'hover:text-[#E34F26] hover:drop-shadow-[0_0_15px_rgba(227,79,38,0.6)]';
  if (t.includes('css')) return 'hover:text-[#1572B6] hover:drop-shadow-[0_0_15px_rgba(21,114,182,0.6)]';
  if (t.includes('js') || t.includes('javascript')) return 'hover:text-[#F7DF1E] hover:drop-shadow-[0_0_15px_rgba(247,223,30,0.6)]';
  if (t.includes('ts') || t.includes('typescript')) return 'hover:text-[#3178C6] hover:drop-shadow-[0_0_15px_rgba(49,120,198,0.6)]';
  if (t.includes('tailwind')) return 'hover:text-[#06B6D4] hover:drop-shadow-[0_0_15px_rgba(6,182,212,0.6)]';
  if (t.includes('node')) return 'hover:text-[#339933] hover:drop-shadow-[0_0_15px_rgba(51,153,51,0.6)]';
  if (t.includes('mysql') || t.includes('sql')) return 'hover:text-[#4479A1] hover:drop-shadow-[0_0_15px_rgba(68,121,161,0.6)]';
  if (t.includes('docker')) return 'hover:text-[#2496ED] hover:drop-shadow-[0_0_15px_rgba(36,150,237,0.6)]';
  if (t.includes('figma')) return 'hover:text-[#F24E1E] hover:drop-shadow-[0_0_15px_rgba(242,78,30,0.6)]';
  if (t.includes('git')) return 'hover:text-[#F05032] hover:drop-shadow-[0_0_15px_rgba(240,80,50,0.6)]';
  if (t.includes('vercel')) return 'hover:text-black dark:hover:text-white hover:drop-shadow-[0_0_15px_rgba(255,255,255,0.6)]';
  if (t.includes('python')) return 'hover:text-[#3776AB] hover:drop-shadow-[0_0_15px_rgba(55,118,171,0.6)]';
  return 'hover:text-emerald-500 hover:drop-shadow-[0_0_15px_rgba(16,185,129,0.6)]';
}

interface ProjectsViewProps {
  onBack: () => void;
}

export default function ProjectsView({ onBack }: ProjectsViewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  // Global theme handling
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains('dark'));

  const toggleTheme = () => {
    const nextIsDark = !isDark;
    setIsDark(nextIsDark);
    if (nextIsDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  // Keep theme in sync if changed from elsewhere
  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains('dark'));
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  // Convert vertical scroll to horizontal full-page scroll
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let isScrolling = false;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      
      if (isScrolling) return;
      
      if (Math.abs(e.deltaY) > 20) {
        isScrolling = true;
        const direction = e.deltaY > 0 ? 1 : -1;
        
        container.scrollBy({
          left: direction * window.innerWidth,
          behavior: 'smooth'
        });

        setTimeout(() => {
          isScrolling = false;
        }, 700);
      }
    };

    container.addEventListener('wheel', handleWheel, { passive: false });
    return () => {
      container.removeEventListener('wheel', handleWheel);
    };
  }, []);

  // Track active slide
  const handleScroll = () => {
    if (!containerRef.current) return;
    const scrollLeft = containerRef.current.scrollLeft;
    const width = window.innerWidth;
    const index = Math.round(scrollLeft / width);
    setActiveIdx(index);
  };

  return (
    <div className="fixed inset-0 z-[100] bg-slate-50 dark:bg-[#1b1d22] text-slate-900 dark:text-white flex flex-col font-sans overflow-hidden transition-colors duration-500">
      
      {/* --- FIXED TOP HEADER --- */}
      <div className="absolute top-0 w-full px-6 lg:px-12 py-8 flex justify-between items-start pointer-events-none z-50">
        
        {/* Left Indicator */}
        <div className="flex items-center gap-4 text-[10px] font-black tracking-[0.2em] uppercase text-slate-500 dark:text-slate-300">
          <motion.div 
            initial={{ width: 0 }} 
            animate={{ width: 48 }} 
            className="h-[2px] bg-emerald-500 dark:bg-slate-500" 
          />
          <motion.span 
            key={activeIdx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {String(activeIdx + 1).padStart(2, '0')} • SELECTED WORK
          </motion.span>
        </div>

        {/* Right Navigation Pill */}
        <div className="bg-white/80 dark:bg-[#111318]/90 backdrop-blur-md rounded-full flex items-center px-4 sm:px-6 py-2 sm:py-3 gap-4 sm:gap-8 pointer-events-auto shadow-2xl border border-slate-200 dark:border-white/5 transition-colors">
          <button onClick={onBack} className="hidden sm:block text-xs font-bold text-slate-800 dark:text-white hover:text-emerald-500 dark:hover:text-slate-300 transition-colors">Projets</button>
          <button onClick={onBack} className="hidden sm:block text-xs font-bold text-slate-800 dark:text-white hover:text-emerald-500 dark:hover:text-slate-300 transition-colors">À propos</button>
          <button onClick={onBack} className="hidden sm:block text-xs font-bold text-slate-800 dark:text-white hover:text-emerald-500 dark:hover:text-slate-300 transition-colors">Services</button>
          <button onClick={onBack} className="hidden sm:block text-xs font-bold text-slate-800 dark:text-white hover:text-emerald-500 dark:hover:text-slate-300 transition-colors">Contact</button>
          
          <button 
            onClick={toggleTheme}
            className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-slate-100 dark:bg-[#1c1f26] flex items-center justify-center hover:bg-slate-200 dark:hover:bg-white/10 transition-colors ml-0 sm:ml-2"
          >
            {isDark ? <Sun className="w-4 h-4 sm:w-5 sm:h-5 text-slate-300" /> : <Moon className="w-4 h-4 sm:w-5 sm:h-5 text-slate-700" />}
          </button>
        </div>
      </div>

      {/* --- MAIN HORIZONTAL SCROLL --- */}
      <div 
        ref={containerRef}
        onScroll={handleScroll}
        className="w-full h-full flex overflow-x-auto overflow-y-hidden snap-x snap-mandatory scrollbar-none"
        style={{ scrollBehavior: 'smooth' }}
      >
        {ALL_PROJECTS.map((project, index) => (
          <div 
            key={project.id} 
            className="min-w-[100vw] h-[100dvh] shrink-0 snap-center flex flex-col lg:flex-row relative"
          >
            {/* Split Container: 45% Left / 55% Right */}
            <div className="w-full lg:w-[45%] flex-1 lg:flex-none flex flex-col justify-center px-12 lg:pl-32 lg:pr-12 relative z-10 pt-24 lg:pt-0">
              
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, type: "spring", bounce: 0.4 }}
                viewport={{ once: false, amount: 0.3 }}
                className="max-w-2xl"
              >
                {/* Description (Top) - Badge Style adapted from Hero, placed just above title */}
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  viewport={{ once: true }}
                  className="mb-6 sm:mb-8 inline-flex items-center gap-2 px-4 py-1.5 bg-[#DCFCE7] dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-300 font-bold text-xs sm:text-sm rounded-full border border-emerald-200 dark:border-emerald-800/50 shadow-sm"
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  {project.description}
                </motion.div>

                {/* Big Title with Wave Animation */}
                <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-[80px] font-black tracking-tighter mb-6 sm:mb-8 text-slate-900 dark:text-white leading-[1.1] flex flex-wrap">
                  {project.title.split('').map((char, index) => (
                    <motion.span
                      key={index}
                      initial={{ y: 0 }}
                      animate={{ y: [0, -10, 0] }}
                      transition={{ 
                        duration: 2, 
                        repeat: Infinity, 
                        repeatDelay: 2, 
                        delay: index * 0.05,
                        ease: "easeInOut"
                      }}
                      className={char === ' ' ? 'w-4 sm:w-8' : 'inline-block'}
                    >
                      {char}
                    </motion.span>
                  ))}
                </h1>
                
                {/* Horizontal Divider */}
                <motion.div 
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  transition={{ duration: 1, delay: 0.2 }}
                  viewport={{ once: true }}
                  className="w-full h-[2px] bg-slate-200 dark:bg-slate-700/50 mb-8 sm:mb-12 origin-left" 
                />

                {/* Tech Stack Icons - Alignées horizontalement, avec cadre de capture au survol */}
                <div className="flex flex-row flex-nowrap overflow-visible items-center gap-6 sm:gap-10 lg:gap-12 mt-4 sm:mt-8">
                  {project.techs.map((tech, i) => (
                    <motion.div 
                      key={tech}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.4 + i * 0.1, type: "spring" }}
                      className={`group relative text-slate-400 dark:text-slate-500 transition-all duration-300 cursor-pointer drop-shadow-sm ${getTechColor(tech)}`} 
                    >
                      {/* Capture Frame (Corners) */}
                      <div className="absolute -inset-3 opacity-0 group-hover:opacity-100 transition-all duration-300 scale-125 group-hover:scale-100 pointer-events-none">
                        <div className="absolute top-0 left-0 w-2.5 h-2.5 border-t-2 border-l-2 border-current opacity-70" />
                        <div className="absolute top-0 right-0 w-2.5 h-2.5 border-t-2 border-r-2 border-current opacity-70" />
                        <div className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b-2 border-l-2 border-current opacity-70" />
                        <div className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b-2 border-r-2 border-current opacity-70" />
                      </div>

                      {/* Icon */}
                      <div className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 flex items-center justify-center [&>svg]:w-full [&>svg]:h-full [&>svg]:!text-inherit transition-transform duration-300 group-hover:scale-110 relative z-10">
                        {renderTechIcon(tech)}
                      </div>

                      {/* Tooltip */}
                      <div className="absolute top-full mt-4 left-1/2 -translate-x-1/2 px-3 py-1 bg-white text-slate-900 text-xs font-black rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none shadow-xl scale-90 group-hover:scale-100 whitespace-nowrap z-50">
                        {tech}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Right Content - Browser Mockup (Flat & Clean) */}
            <div className="w-full lg:w-[55%] flex-1 lg:flex-none flex items-center justify-center p-6 sm:p-10 lg:p-16 relative min-h-0 pb-24 lg:pb-0">

              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, type: "spring", bounce: 0.3, delay: 0.2 }}
                viewport={{ once: false, amount: 0.3 }}
                className="ux-parent ux-parent--void w-full max-w-[100%] lg:max-w-[95%] xl:max-w-4xl"
                style={{ height: 'auto', aspectRatio: '16/10' }}
              >
                <div 
                  className={`ux-card bg-slate-100 dark:bg-[#181a1f] overflow-hidden flex flex-col relative z-10 ${project.siteUrl !== '#' ? 'cursor-pointer' : ''}`}
                  onClick={() => {
                    if (project.siteUrl !== '#') window.open(project.siteUrl, '_blank');
                  }}
                  style={{ borderRadius: '1rem', border: '1px solid rgba(255,255,255,0.1)' }}
                >
                  {/* Glass overlay that activates on hover via ux-parent */}
                  <div className="ux-glass" style={{ borderRadius: '1rem', opacity: 0.5, pointerEvents: 'none' }}></div>
                  
                  <GlowingEffect spread={120} borderWidth={2} glow={true} color={isDark ? "rgba(224, 248, 63, 0.4)" : "rgba(16, 185, 129, 0.4)"} />
                  
                  {/* Clean Browser Header */}
                  <div className="h-10 sm:h-12 bg-slate-200 dark:bg-[#1e1e1e] flex items-center px-4 shrink-0 relative border-b border-slate-300 dark:border-white/5 z-20">
                    <div className="flex gap-2 z-10">
                      <div className="w-3 h-3 rounded-full bg-[#ff5f56] shadow-sm" />
                      <div className="w-3 h-3 rounded-full bg-[#ffbd2e] shadow-sm" />
                      <div className="w-3 h-3 rounded-full bg-[#27c93f] shadow-sm" />
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="bg-white dark:bg-[#111111] border border-slate-300 dark:border-white/10 px-6 sm:px-16 py-1.5 rounded-md text-[10px] sm:text-[11px] text-slate-500 dark:text-slate-400 font-medium truncate max-w-[60%]">
                        {project.siteUrl !== '#' ? project.siteUrl.replace('https://', '') : (project.githubUrl !== '#' ? project.githubUrl.replace('https://', '') : 'localhost:3000')}
                      </div>
                    </div>
                  </div>
                  
                  {/* Mockup Body Content */}
                  <div className="flex-1 bg-white overflow-hidden relative z-20">
                     {project.siteUrl && project.siteUrl !== '#' ? (
                       <>
                          <iframe 
                            src={project.siteUrl} 
                            className="w-full h-full border-0 pointer-events-none" 
                            title={`Preview of ${project.title}`}
                            sandbox="allow-scripts allow-same-origin"
                            loading="lazy"
                          />
                          {/* Overlay to prevent iframe from capturing clicks/scrolls */}
                          <div className="absolute inset-0 z-10" />
                       </>
                     ) : (
                       <div className="w-full h-full bg-slate-50 dark:bg-[#0A0D14] flex items-center justify-center flex-col text-slate-400">
                         <span className="text-2xl font-black mb-2 text-slate-800 dark:text-white">{project.title}</span>
                         <span className="text-sm">Aperçu en cours de développement</span>
                       </div>
                     )}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        ))}
      </div>
      
      {/* --- FIXED BOTTOM CONTROLS --- */}
      <div className="absolute bottom-6 sm:bottom-12 w-full px-8 sm:px-12 flex justify-between items-end pointer-events-none z-50">
        
        {/* Bottom Left: Github Logo */}
        <div className="pointer-events-auto">
          <a 
            href="https://github.com/ASSIHOU-ROGER" 
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 sm:w-16 sm:h-16 rounded-full border-2 border-orange-500/50 bg-[#111] flex items-center justify-center text-orange-500 hover:bg-orange-500 hover:text-white transition-all duration-300 shadow-[0_0_20px_rgba(249,115,22,0.3)] hover:shadow-[0_0_30px_rgba(249,115,22,0.6)] hover:scale-110 group"
            title="Mon GitHub"
          >
            <Github className="w-5 h-5 sm:w-7 sm:h-7 group-hover:rotate-[360deg] transition-transform duration-700" />
          </a>
        </div>

        {/* Bottom Right: Back Button */}
        <div className="pointer-events-auto">
          <button 
            onClick={onBack}
            className="w-12 h-12 sm:w-16 sm:h-16 rounded-full border-2 border-slate-300 dark:border-white/20 bg-white dark:bg-[#222] flex items-center justify-center text-slate-900 dark:text-white hover:bg-slate-900 hover:text-white dark:hover:bg-white dark:hover:text-black transition-all duration-300 shadow-xl hover:scale-110"
            title="Retour"
          >
            <ArrowLeft className="w-5 h-5 sm:w-7 sm:h-7" />
          </button>
        </div>
      </div>
      
    </div>
  );
}
