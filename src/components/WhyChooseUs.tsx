import { useRef } from 'react';
import {
  Users,
  Layers,
  Globe,
  Code,
  Sparkles,
  Server
} from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';

export default function WhyChooseUs() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Create a 600vh scroll container so scrolling feels long and smooth
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Interpolate the exact cube rotations provided in the original code's STOPS
  const cubeTransform = useTransform(
    scrollYProgress,
    [0, 0.2, 0.4, 0.6, 0.8, 1],
    [
      "rotateX(90deg) rotateY(0deg)",
      "rotateX(0deg) rotateY(0deg)",
      "rotateX(0deg) rotateY(-90deg)",
      "rotateX(0deg) rotateY(-180deg)",
      "rotateX(0deg) rotateY(-270deg)",
      "rotateX(-90deg) rotateY(-360deg)"
    ]
  );

  const features = [
    {
      id: 'feat-1',
      title: 'SaaS Development',
      description: 'Développement complet de plateformes de services (SaaS) sécurisées, robustes, incluant l’intégration complète de paiements et abonnements premium.',
      icon: <Layers className="w-6 h-6 text-rose-500" />,
      iconBg: 'bg-rose-500/20 text-rose-500',
    },
    {
      id: 'feat-2',
      title: 'Sites Vitrines & Portfolios',
      description: 'Conception et développement de sites vitrines créatifs, de portfolios et d’espaces pour communautés gaming d’une fluidité absolue.',
      icon: <Globe className="w-6 h-6 text-sky-500" />,
      iconBg: 'bg-sky-500/20 text-sky-500',
    },
    {
      id: 'feat-3',
      title: 'Frontend Engineering',
      description: 'Intégration pixel-perfect avec architectures modernes (React, Tailwind CSS, Motion), assurant vitesse SEO et accessibilité optimale.',
      icon: <Code className="w-6 h-6 text-purple-500" />,
      iconBg: 'bg-purple-500/20 text-purple-500',
    },
    {
      id: 'feat-4',
      title: '3D Web & Logo Design',
      description: 'Création d’identités visuelles percutantes, modélisation web 3D immersive et logos vectoriels adaptés à l’identité de votre marque.',
      icon: <Sparkles className="w-6 h-6 text-emerald-500" />,
      iconBg: 'bg-emerald-500/20 text-emerald-500',
    },
    {
      id: 'feat-5',
      title: 'DevOps & Architecture',
      description: 'Mise en production sécurisée, serveurs sur Cloud Run, conteneurisation Docker et gestion ultra stricte des environnements API.',
      icon: <Server className="w-6 h-6 text-amber-500" />,
      iconBg: 'bg-amber-500/20 text-amber-500',
    },
    {
      id: 'feat-6',
      title: 'Tech Lead & Pilotage',
      description: 'Direction technique, mentoring stratégique pour développeurs, revues de code méticuleuses et audits rigoureux de performance.',
      icon: <Users className="w-6 h-6 text-indigo-500" />,
      iconBg: 'bg-indigo-500/20 text-indigo-500',
    },
  ];

  // The 6 faces map to the 6 features
  const faces = [
    { id: 'top', transform: 'rotateX(-90deg) translateZ(calc(var(--s) / 2))', feature: features[0] },
    { id: 'front', transform: 'translateZ(calc(var(--s) / 2))', feature: features[1] },
    { id: 'right', transform: 'rotateY(90deg) translateZ(calc(var(--s) / 2))', feature: features[2] },
    { id: 'back', transform: 'rotateY(180deg) translateZ(calc(var(--s) / 2))', feature: features[3] },
    { id: 'left', transform: 'rotateY(-90deg) translateZ(calc(var(--s) / 2))', feature: features[4] },
    { id: 'bottom', transform: 'rotateX(90deg) translateZ(calc(var(--s) / 2))', feature: features[5] },
  ];

  return (
    <section 
      ref={containerRef}
      className="relative w-full h-[600vh] bg-[#FCF9F4] dark:bg-[#040807] font-mono selection:bg-emerald-500/30 selection:text-emerald-900 dark:selection:bg-[#00ffd6]/30 dark:selection:text-[#00ffd6] transition-colors duration-300" 
      id="why-choose-us"
    >
      <div className="sticky top-0 w-full h-screen overflow-hidden flex items-center justify-center" style={{ perspective: '1100px' }}>
        
        {/* Floating Top Header */}
        <div className="absolute top-8 sm:top-12 left-0 right-0 flex justify-center z-10 pointer-events-none">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center bg-white/80 dark:bg-[#0A1620]/80 backdrop-blur-md border border-slate-200 dark:border-[#00ffd6]/20 px-8 py-3 rounded-full brutalist-shadow-sm dark:shadow-[0_0_30px_rgba(0,255,214,0.1)]"
          >
            <span className="text-emerald-600 dark:text-[#00ffd6] font-bold text-xs sm:text-sm uppercase tracking-[0.2em]">
              Services & Expertises
            </span>
          </motion.div>
        </div>

        {/* 3D Cube Container */}
        <motion.div 
          className="relative will-change-transform"
          style={{ 
            width: 'var(--s)', 
            height: 'var(--s)', 
            '--s': 'min(74vw, 74vh, 560px)' as any,
            transformStyle: 'preserve-3d',
            transform: cubeTransform
          }}
        >
          {faces.map((face, idx) => (
            <div 
              key={face.id}
              className="absolute inset-0 overflow-hidden flex flex-col items-center justify-center p-8 sm:p-14 text-center bg-white dark:bg-[#040807] border-4 border-slate-900 dark:border-0 dark:ring-1 dark:ring-[#00ffd6]/15 brutalist-shadow-xl dark:shadow-[inset_0_0_120px_rgba(0,0,0,0.95)]"
              style={{
                backfaceVisibility: 'hidden',
                transform: face.transform,
              }}
            >
              {/* Grid background that adapts to dark mode via currentColor */}
              <div 
                className="absolute inset-0 pointer-events-none opacity-5 dark:opacity-10 text-slate-900 dark:text-white"
                style={{ 
                  backgroundImage: 'repeating-linear-gradient(0deg, currentColor 0, currentColor 1px, transparent 1px, transparent 48px), repeating-linear-gradient(90deg, currentColor 0, currentColor 1px, transparent 1px, transparent 48px)'
                }}
              />

              <div className={`w-20 h-20 sm:w-28 sm:h-28 mb-8 rounded-[2rem] flex items-center justify-center ${face.feature.iconBg} border border-slate-900/10 dark:border-white/5 shadow-xl dark:shadow-2xl z-10`}>
                <div className="scale-[1.8] sm:scale-[2.2]">
                  {face.feature.icon}
                </div>
              </div>
              
              <h3 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight mb-4 sm:mb-6 leading-[1.1] font-sans z-10">
                {face.feature.title}
              </h3>
              
              <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-400 font-medium max-w-sm leading-[1.8] z-10">
                {face.feature.description}
              </p>

              {/* Number overlay at bottom left */}
              <div className="absolute bottom-6 left-8 font-sans text-[3rem] sm:text-[5rem] font-black text-slate-900/5 dark:text-white/[0.03] pointer-events-none select-none tracking-tighter z-0">
                0{idx + 1}
              </div>
              
              {/* Corner Accents */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-slate-900 dark:border-t-2 dark:border-l-2 dark:border-slate-900/0 dark:!border-[#00ffd6]/30 pointer-events-none" />
              <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-slate-900 dark:border-t-2 dark:border-r-2 dark:border-slate-900/0 dark:!border-[#00ffd6]/30 pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-slate-900 dark:border-b-2 dark:border-l-2 dark:border-slate-900/0 dark:!border-[#00ffd6]/30 pointer-events-none" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-slate-900 dark:border-b-2 dark:border-r-2 dark:border-slate-900/0 dark:!border-[#00ffd6]/30 pointer-events-none" />
            </div>
          ))}
        </motion.div>

        {/* Scroll Progress HUD */}
        <div className="absolute bottom-10 right-10 text-right hidden lg:block z-10 pointer-events-none">
          <div className="text-[10px] tracking-[0.2em] uppercase text-slate-500 mb-2 font-bold">Système Actif</div>
          <div className="w-32 h-[1px] bg-slate-300 dark:bg-slate-800 relative overflow-hidden ml-auto">
            <motion.div 
              className="absolute inset-y-0 left-0 bg-emerald-500 dark:bg-[#00ffd6]" 
              style={{ scaleX: scrollYProgress, transformOrigin: 'left' }} 
            />
          </div>
        </div>

        {/* Scroll Instruction */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-center z-10 pointer-events-none lg:hidden">
           <span className="text-[10px] tracking-[0.2em] uppercase text-slate-500 font-bold">Défilez pour explorer</span>
        </div>

      </div>
    </section>
  );
}
