import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Sun, Moon } from 'lucide-react';

export default function ThemeToggle() {
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
    
    const initialTheme = savedTheme || 'dark';
    setTheme(initialTheme);
    
    if (initialTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    localStorage.setItem('theme', nextTheme);
    
    if (nextTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  return (
    <button
      onClick={toggleTheme}
      type="button"
      className="relative flex items-center justify-center p-1 cursor-pointer focus:outline-hidden group select-none"
      aria-label={`Activer le mode ${theme === 'light' ? 'sombre' : 'clair'}`}
    >
      {/* Track Container */}
      <div className="w-[104px] h-[36px] bg-[#9CA3AF]/40 dark:bg-slate-800/60 rounded-full border border-white/10 dark:border-slate-700/50 flex items-center relative transition-colors duration-300">
        
        {/* Label Left (Dark Mode State) */}
        <span 
          className={`absolute left-3.5 text-xs font-black uppercase font-sans tracking-wider transition-all duration-300 ${
            theme === 'dark' 
              ? 'opacity-100 translate-x-0 text-slate-200' 
              : 'opacity-0 -translate-x-2 text-slate-400'
          }`}
        >
          Dark
        </span>

        {/* Label Right (Light Mode State) */}
        <span 
          className={`absolute right-3.5 text-xs font-black uppercase font-sans tracking-wider transition-all duration-300 ${
            theme === 'light' 
              ? 'opacity-100 translate-x-0 text-slate-100' 
              : 'opacity-0 translate-x-2 text-slate-400'
          }`}
        >
          Light
        </span>

      </div>

      {/* Floating Glass Bubble Thumb */}
      <motion.div
        className="absolute left-0 w-12 h-12 rounded-full flex items-center justify-center z-10"
        animate={{
          x: theme === 'light' ? 0 : 60
        }}
        transition={{
          type: 'spring',
          stiffness: 300,
          damping: 25
        }}
      >
        {/* Glass Sphere styling */}
        <div className="w-12 h-12 rounded-full relative overflow-hidden bg-gradient-to-tr from-white/10 to-white/45 dark:from-slate-700/20 dark:to-white/40 backdrop-blur-xl border border-white/50 dark:border-white/30 shadow-[inset_0_2px_4px_rgba(255,255,255,0.7),_0_4px_10px_rgba(0,0,0,0.15)] flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
          
          {/* Top Edge Highlight / Reflection Crescent */}
          <div className="absolute top-1 left-1.5 right-1.5 h-3 bg-gradient-to-b from-white/70 to-transparent rounded-full" />
          
          {/* Bottom reflection */}
          <div className="absolute bottom-1.5 left-2 right-2 h-2.5 bg-gradient-to-t from-white/20 to-transparent rounded-full" />

          {/* Light flare overlay */}
          <div className="absolute top-2.5 right-2.5 w-1.5 h-1.5 bg-white rounded-full opacity-60 filter blur-[0.2px]" />

          {/* Icon switcher (animated/faded) */}
          <div className="relative z-10">
            {theme === 'light' ? (
              <Sun className="w-5 h-5 text-white filter drop-shadow-[0_0_3px_rgba(255,255,255,0.8)]" strokeWidth={2.5} />
            ) : (
              <Moon className="w-5 h-5 text-indigo-100 filter drop-shadow-[0_0_3px_rgba(255,255,255,0.8)]" strokeWidth={2.5} />
            )}
          </div>
        </div>
      </motion.div>
    </button>
  );
}
