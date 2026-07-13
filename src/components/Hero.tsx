import { useState, useEffect, useRef } from 'react';
import {
  Play,
  ArrowRight,
  Target,
  Star,
  Layers,
  Sparkles,
  Trophy,
  Terminal,
  Cpu,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  Database,
  Check,
  Activity,
  Sparkle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { FlyText } from './ui/fly-text';

interface HeroProps {
  onStartFree: () => void;
  onViewJourney: () => void;
}

const systemCards = [
  {
    id: 'frontend',
    title: 'Développement Front-End',
    description: 'React, Next.js, Tailwind — interfaces premium et performantes.',
    bgColor: 'bg-blue-600 dark:bg-blue-700',
    badge: 'Compétence 01'
  },
  {
    id: 'uiux',
    title: 'Design UI / UX',
    description: 'Figma, Design Systems, Prototypes — conception d’interfaces esthétiques, intuitives et centrées utilisateur.',
    bgColor: 'bg-emerald-600 dark:bg-emerald-700',
    badge: 'Compétence 02'
  },
  {
    id: 'backend',
    title: 'API & Back-End',
    description: 'Node.js, Express, PostgreSQL — conception d’APIs robustes, sécurité, bases de données relationnelles et architectures scalables.',
    bgColor: 'bg-indigo-600 dark:bg-indigo-700',
    badge: 'Compétence 03'
  },
  {
    id: 'ai',
    title: 'Intégration d’IA & LLMs',
    description: 'Gemini, Vercel AI SDK — prompts dynamiques, agents autonomes et streaming.',
    bgColor: 'bg-purple-600 dark:bg-purple-700',
    badge: 'Compétence 04'
  },
  {
    id: 'performance',
    title: 'Optimisation & DevOps',
    description: 'Vite, Docker, CI/CD — chargement instantané, SEO et scores Lighthouse maximaux.',
    bgColor: 'bg-orange-600 dark:bg-orange-700',
    badge: 'Compétence 05'
  }
];

const headingContainer = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.04,
      delayChildren: 0.05
    }
  }
};

const letterVariant = {
  hidden: { opacity: 0, y: 25, scale: 0.8 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: 'spring', damping: 12, stiffness: 150 }
  }
};

export default function Hero({ onStartFree, onViewJourney }: HeroProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const autoplayTimer = useRef<NodeJS.Timeout | null>(null);

  // Autoplay functionality
  useEffect(() => {
    if (!isPaused) {
      autoplayTimer.current = setInterval(() => {
        setActiveIndex((prev) => (prev + 1) % systemCards.length);
      }, 4000);
    }
    return () => {
      if (autoplayTimer.current) {
        clearInterval(autoplayTimer.current);
      }
    };
  }, [isPaused]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + systemCards.length) % systemCards.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % systemCards.length);
  };

  const activeCard = systemCards[activeIndex];

  return (
    <section className="w-full max-w-7xl mx-auto px-4 py-12 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative overflow-hidden" id="hero-section">
      {/* Decorative patterns */}
      <div className="absolute top-1/4 left-1/2 w-96 h-96 bg-yellow-100 rounded-full blur-3xl opacity-40 -z-10" />
      <div className="absolute bottom-10 left-10 w-72 h-72 bg-emerald-100 rounded-full blur-3xl opacity-30 -z-10" />

      {/* Left Column: Hero Content rewritten for developer profile */}
      <div className="lg:col-span-7 flex flex-col items-start gap-8">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: 'spring', damping: 12, duration: 0.6 }}
          className="inline-flex items-center gap-2.5 px-5 py-2 bg-[#DCFCE7] text-emerald-800 font-extrabold text-base rounded-full brutalist-border-thin brutalist-shadow-sm hover:rotate-2 transition-transform cursor-default"
        >
          <span className="w-3.5 h-3.5 bg-emerald-600 rounded-full animate-ping" />
          <span>Roger ASSIHOU • Product-Minded Full Stack Engineer</span>
        </motion.div>

        {/* Big Brutalist Heading with letter by letter stagger */}
        <motion.h1
          initial="hidden"
          animate="visible"
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black tracking-tight text-slate-900 leading-[1.1] cursor-default select-none dark:text-white flex flex-wrap gap-x-2.5 sm:gap-x-4 gap-y-1 items-baseline"
        >
          <span className="inline-block">
            {"Hi, I'am".split("").map((char, index) => {
              if (char === " ") {
                return <span key={`space1-${index}`} className="inline-block">&nbsp;</span>;
              }
              const delay = index * 0.05;
              return (
                <motion.span
                  key={`char1-${index}`}
                  initial={{ opacity: 0, y: 15, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 120, damping: 12, delay }}
                  className="inline-block origin-bottom transition-colors hover:text-emerald-500"
                  whileHover={{ scale: 1.15, rotate: 3, y: -4 }}
                >
                  {char}
                </motion.span>
              );
            })}
          </span>

          <span className="text-emerald-500 relative inline-block">
            {"Roger".split("").map((char, index) => {
              const delay = (9 + index) * 0.05;
              return (
                <motion.span
                  key={`char2-${index}`}
                  initial={{ opacity: 0, y: 15, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 120, damping: 12, delay }}
                  className="inline-block origin-bottom transition-colors hover:text-slate-950 dark:hover:text-white"
                  whileHover={{ scale: 1.15, rotate: -3, y: -4 }}
                >
                  {char}
                </motion.span>
              );
            })}
            <span className="inline-block">&nbsp;</span>
            {"ASSIHOU".split("").map((char, index) => {
              const delay = (15 + index) * 0.05;
              return (
                <motion.span
                  key={`char3-${index}`}
                  initial={{ opacity: 0, y: 15, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 120, damping: 12, delay }}
                  className="inline-block origin-bottom transition-colors hover:text-orange-500"
                  whileHover={{ scale: 1.15, rotate: 4, y: -4 }}
                >
                  {char}
                </motion.span>
              );
            })}

            <svg className="absolute -bottom-2 left-0 w-full h-3 text-emerald-300 dark:text-emerald-700" viewBox="0 0 100 10" preserveAspectRatio="none">
              <path d="M0,5 Q50,10 100,5" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" />
            </svg>
          </span>
        </motion.h1>

        {/* Subheading text */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="mt-6 md:mt-8 max-w-2xl mx-auto text-lg sm:text-xl md:text-2xl text-slate-700 dark:text-slate-300 font-medium leading-[1.6]"
        >
          Création de composants UI haute fidélité, d’architectures logicielles au pixel près et d’interfaces ultra réactives en React, Vite et Tailwind CSS.
        </motion.p>

        {/* Call to Actions matching layout exactly */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', damping: 15, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-5 w-full sm:w-auto mt-4"
        >
          <button
            onClick={onStartFree}
            className="flex items-center justify-center gap-3 bg-emerald-500 hover:bg-emerald-400 text-slate-900 font-extrabold px-10 py-5 rounded-xl brutalist-border brutalist-shadow hover:brutalist-shadow-md hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0 active:translate-y-0 active:brutalist-shadow transition-all text-lg sm:text-xl cursor-pointer hover:rotate-1"
            id="hero-start-free-btn"
          >
            <span>Recruter Roger ASSIHOU</span>
            <ArrowRight className="w-6 h-6 animate-pulse" strokeWidth={2.5} />
          </button>

          <button
            onClick={onViewJourney}
            className="flex items-center justify-center bg-[#D6E6F2] hover:bg-[#C2D7EA] dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-900 dark:text-white font-extrabold px-10 py-5 rounded-xl brutalist-border brutalist-shadow hover:brutalist-shadow-md hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0 active:translate-y-0 active:brutalist-shadow transition-all text-lg sm:text-xl cursor-pointer hover:-rotate-1"
            id="hero-view-journey-btn"
          >
            Voir mon parcours
          </button>
        </motion.div>

        {/* Horizontal Stats adapted to engineer metrics */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="grid grid-cols-3 gap-6 md:gap-14 pt-10 mt-6 border-t-3 border-dashed border-slate-300 dark:border-slate-800 w-full max-w-2xl"
        >
          <div className="hover:scale-105 transition-transform duration-200">
            <span className="block text-4xl md:text-5xl font-black text-slate-900 dark:text-white" id="stat-courses">15+</span>
            <span className="text-sm md:text-base font-bold text-slate-500 dark:text-slate-400">Projets Lancés</span>
          </div>
          <div className="hover:scale-105 transition-transform duration-200">
            <span className="block text-4xl md:text-5xl font-black text-slate-900 dark:text-white" id="stat-students">1K+</span>
            <span className="text-sm md:text-base font-bold text-slate-500 dark:text-slate-400">Utilisateurs Atteints</span>
          </div>
          <div className="hover:scale-105 transition-transform duration-200">
            <span className="block text-4xl md:text-5xl font-black text-slate-900 dark:text-white" id="stat-instructors">+2 Ans</span>
            <span className="text-sm md:text-base font-bold text-slate-500 dark:text-slate-400">d'Expérience</span>
          </div>
        </motion.div>
      </div>

      {/* Right Column: High Fidelity Interactable Neo-brutalist System Cards Carousel */}
      <div className="lg:col-span-5 flex flex-col justify-center items-center py-12 relative animate-fade-in">

        {/* Main Card space with pause-on-hover triggers */}
        <div
          className="relative w-full max-w-[370px] min-h-[350px] flex items-stretch"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCard.id}
              initial={{ opacity: 0, x: 40, scale: 0.97 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -40, scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 220, damping: 22 }}
              className={`relative w-full ${activeCard.bgColor} brutalist-border rounded-2xl p-7 brutalist-shadow-lg hover:brutalist-shadow-xl transition-all duration-350 cursor-default flex flex-col justify-between overflow-hidden group select-none`}
            >
              {/* Top Row: Play/Pause Indicator & badge */}
              <div className="flex justify-between items-center mb-6">
                <span className="text-[11px] font-black tracking-widest uppercase opacity-80 bg-white/20 px-2.5 py-1 rounded border border-white/30 text-white">
                  {activeCard.badge}
                </span>

                {/* Decorative Play Indicator for autoplay state */}
                <div className="flex items-center gap-1.5 text-[10px] text-white/80 font-black uppercase tracking-wider">
                  {!isPaused && (
                    <span className="flex h-1.5 w-1.5 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-white"></span>
                    </span>
                  )}
                  <span>{isPaused ? 'Pause' : 'Auto'}</span>
                </div>
              </div>

              {/* Card Title (Competence) - styled heavy like the image */}
              <div className="flex-1 flex flex-col justify-start pt-2">
                <h3 className="font-extrabold text-3xl sm:text-4xl text-white leading-[1.15] tracking-tight mb-4 drop-shadow-xs">
                  {activeCard.title}
                </h3>
              </div>

              {/* Card Description */}
              <div className="mt-auto pt-4 border-t border-white/25">
                <p className="text-base sm:text-lg font-medium text-white/95 leading-relaxed font-sans">
                  {activeCard.description}
                </p>
              </div>

            </motion.div>
          </AnimatePresence>

          {/* Floaters representing architectural quality around widget */}
          <motion.div
            animate={{ y: [0, -5, 0], rotate: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
            className="absolute -top-5 -right-4 w-12 h-12 bg-rose-300 rounded-xl brutalist-border flex items-center justify-center brutalist-shadow-sm cursor-help hover:scale-110 active:rotate-12 transition-all z-10"
            title="Clean Architecture Code"
          >
            <Cpu className="w-6 h-6 text-slate-1000" strokeWidth={2.5} />
          </motion.div>

          <motion.div
            animate={{ y: [0, 7, 0], scale: [1, 1.08, 1] }}
            transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut', delay: 1 }}
            className="absolute top-1/2 -right-4 w-10.5 h-10.5 bg-yellow-300 rounded-full brutalist-border flex items-center justify-center brutalist-shadow-sm cursor-help hover:scale-110 active:scale-95 transition-all z-10"
            title="Performance Lighthouse A+"
          >
            <Star className="w-5.5 h-5.5 text-slate-1000 fill-yellow-500" strokeWidth={2.5} />
          </motion.div>

          <motion.div
            animate={{ x: [0, -5, 0], rotate: [0, -5, 0] }}
            transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut', delay: 0.5 }}
            className="absolute -bottom-5 -left-4 w-10.5 h-10.5 bg-purple-300 rounded-lg brutalist-border flex items-center justify-center brutalist-shadow-sm cursor-help hover:scale-110 transition-all z-10"
            title="Capacité Full Stack"
          >
            <Layers className="w-5.5 h-5.5 text-slate-1000" strokeWidth={2.5} />
          </motion.div>
        </div>

        {/* Manual Slideshow Controls underneath card */}
        <div className="flex items-center gap-6 mt-8">

          <button
            onClick={handlePrev}
            type="button"
            className="w-11 h-11 rounded-xl bg-white dark:bg-slate-800 brutalist-border flex items-center justify-center text-slate-900 dark:text-white brutalist-shadow-sm hover:brutalist-shadow hover:-translate-y-0.5 active:translate-y-0 active:brutalist-shadow-sm cursor-pointer transition-all"
            aria-label="Système précédent"
          >
            <ChevronLeft className="w-5 h-5" strokeWidth={2.5} />
          </button>

          {/* Dot Indicators */}
          <div className="flex items-center gap-2.5">
            {systemCards.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`w-3.5 h-3.5 rounded-full border-2 border-slate-900 transition-all duration-200 cursor-pointer ${activeIndex === idx
                    ? 'bg-emerald-500 scale-110 shadow-sm'
                    : 'bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600'
                  }`}
                aria-label={`Aller au système ${idx + 1}`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            type="button"
            className="w-11 h-11 rounded-xl bg-white dark:bg-slate-800 brutalist-border flex items-center justify-center text-slate-900 dark:text-white brutalist-shadow-sm hover:brutalist-shadow hover:-translate-y-0.5 active:translate-y-0 active:brutalist-shadow-sm cursor-pointer transition-all"
            aria-label="Système suivant"
          >
            <ChevronRight className="w-5 h-5" strokeWidth={2.5} />
          </button>

        </div>

      </div>
    </section>
  );
}
