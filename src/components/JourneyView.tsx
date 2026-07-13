import React, { useRef, useState, useEffect, useLayoutEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Plus, Map, Briefcase, GraduationCap, Cpu, Code } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './JourneyView.css';

gsap.registerPlugin(ScrollTrigger);

interface JourneyViewProps {
  onBack: () => void;
}

export default function JourneyView({ onBack }: JourneyViewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const [activeNode, setActiveNode] = useState<number | null>(null);

  // Nodes for the journey
  const nodes = [
    {
      id: 1,
      title: "Hackaton IFRI",
      date: "Mars 2025",
      role: "Frontend & Maquette",
      desc: "Participation au frontend et à la maquette d’un site de gestion des épreuves pour les étudiants de l’UAC.",
      x: 300,
      y: 500,
      color: "#3b82f6", // Blue
      icon: <Code className="w-5 h-5" />,
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=600&auto=format&fit=crop"
    },
    {
      id: 2,
      title: "Projet Intégrateur",
      date: "Juin 2025",
      role: "Backend Django",
      desc: "Mise en place du backend d’une application de covoiturage avec Django (Python) à l'IFRI.",
      x: 900,
      y: 300,
      color: "#10b981", // Emerald
      icon: <Cpu className="w-5 h-5" />,
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=600&auto=format&fit=crop"
    },
    {
      id: 3,
      title: "Tech Lab Horizon",
      date: "Août 2025",
      role: "Stage Professionnel",
      desc: "Acquisition des bases de Python et dév backend, réseaux informatiques et administration Linux.",
      x: 1500,
      y: 650,
      color: "#8b5cf6", // Purple
      icon: <Briefcase className="w-5 h-5" />,
      image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=600&auto=format&fit=crop"
    },
    {
      id: 4,
      title: "Sécurité Informatique",
      date: "En cours",
      role: "Formation IFRI",
      desc: "Deuxième année de formation en sécurité informatique à l'Institut de formation et de recherche en Informatique (IFRI).",
      x: 2100,
      y: 400,
      color: "#eab308", // Yellow
      icon: <GraduationCap className="w-5 h-5" />,
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=600&auto=format&fit=crop"
    }
  ];

  // SVG Path definition (S-curves connecting nodes)
  const pathD = `M 300 500 C 600 500, 600 300, 900 300 C 1200 300, 1200 650, 1500 650 C 1800 650, 1800 400, 2100 400`;

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
    const wrapper = containerRef.current;
    if (!wrapper) return;

    // Map vertical trackpad/mouse scroll to horizontal scroll
    // The user requested that swiping DOWN (negative deltaY) moves FORWARD.
    const handleWheel = (e: WheelEvent) => {
      // Swiping down gives negative deltaY. We subtract it from scrollLeft to increase it.
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        wrapper.scrollLeft -= e.deltaY;
      }
    };
    wrapper.addEventListener('wheel', handleWheel, { passive: false });

    const ctx = gsap.context(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      // 2. Hide scroll instruction when user begins scrolling horizontally
      gsap.to(".scroll-instruction", {
        opacity: 0,
        y: 20,
        scrollTrigger: {
          trigger: canvas,
          scroller: wrapper,
          horizontal: true,
          start: "left left",
          end: "+=100",
          scrub: true
        }
      });

      // 3. Draw SVG Lines Interactively
      const paths = wrapper.querySelectorAll(".line-path") as NodeListOf<SVGPathElement>;
      paths.forEach((path) => {
        const length = path.getTotalLength();
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });

        gsap.to(path, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: path,
            scroller: wrapper,
            horizontal: true,
            start: "left right-=200",
            end: "right center",
            scrub: true
          }
        });
      });

      // 4. Pop-in animations for Cards, Dots, and Buttons
      const revealElements = wrapper.querySelectorAll(".gs-reveal");
      revealElements.forEach((el) => {
        gsap.from(el, {
          scale: 0,
          opacity: 0,
          rotation: el.classList.contains("plus-btn") ? -90 : 0,
          duration: 0.8,
          ease: "back.out(1.4)",
          scrollTrigger: {
            trigger: el,
            scroller: wrapper,
            horizontal: true,
            start: "left right-=150",
            toggleActions: "play none none reverse"
          }
        });
      });
      
    }, wrapper);

    return () => {
      wrapper.removeEventListener('wheel', handleWheel);
      ctx.revert();
    };
  }, []);

  return (
    <div className="journey-map relative bg-slate-50 dark:bg-slate-950 font-sans z-50">
      
      {/* Top Header Navigation (Fixed over scroll content) */}
      <div className="fixed top-0 inset-x-0 p-6 flex justify-between items-center z-50 pointer-events-none">
        <button
          onClick={onBack}
          className="pointer-events-auto inline-flex items-center gap-2 px-5 py-2.5 bg-slate-900 text-white dark:bg-white dark:text-slate-900 rounded-full font-bold brutalist-shadow-sm hover:brutalist-shadow transition-all hover:-translate-y-0.5"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Retour</span>
        </button>

        <div className="pointer-events-auto bg-white/80 dark:bg-slate-900/80 backdrop-blur-md px-6 py-2.5 rounded-full border-2 border-slate-900 dark:border-slate-700 brutalist-shadow-sm font-black flex items-center gap-3">
          <Map className="w-5 h-5 text-emerald-500" />
          <span className="text-slate-900 dark:text-white uppercase tracking-wider text-sm">Mon Parcours</span>
        </div>
      </div>

      {/* Main Scroll Area */}
      <div className="scroll-wrapper" ref={containerRef}>
        
        {/* Scroll Instruction */}
        <div className="scroll-instruction flex items-center gap-2 border-2 border-slate-200 dark:border-slate-800">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 9l-3 3 3 3M9 5l3-3 3 3M19 9l3 3-3 3M9 19l3 3 3-3"/>
            <path d="M2 12h20M12 2v20"/>
          </svg>
          Défilez vers le bas pour explorer
        </div>

        <div className="canvas" ref={canvasRef}>
          {/* SVG Connection Lines Layer */}
          <svg className="lines-layer" viewBox="0 0 2500 1000" preserveAspectRatio="none">
            {/* Background dashed line */}
            <path 
              d={pathD} 
              className="line-path" 
              strokeDasharray="10 15" 
              opacity="0.3" 
            />
            
            {/* Animated drawing line */}
            <path 
              d={pathD} 
              className="line-path" 
            />
          </svg>

          {/* Nodes */}
          {nodes.map((node) => (
            <React.Fragment key={node.id}>
              
              {/* Central Connector Dot on path */}
              <div 
                className="clay-element connector-dot gs-reveal" 
                style={{ left: node.x, top: node.y }} 
              />

              {/* The Card Element positioned above the path */}
              <div
                className="clay-element card gs-reveal"
                style={{ left: node.x, top: node.y - 150 }}
                onClick={() => setActiveNode(activeNode === node.id ? null : node.id)}
              >
                <div className="card-video-wrap">
                  <div className="overlay" style={{ backgroundColor: node.color }}></div>
                  <img src={node.image} alt={node.title} className="thumbnail" />
                  
                  <div className="header-badges">
                    <div className="badge-group">
                      <div className="badge" style={{ backgroundColor: node.color }}>
                        {node.date}
                      </div>
                    </div>
                    <div className="badge icon text-slate-900">
                      {node.icon}
                    </div>
                  </div>

                  <div className="title">
                    {node.title}
                  </div>
                </div>

                <div className="card-stats">
                  <div className="block w-full text-center">{node.role}</div>
                </div>

                <AnimatePresence>
                  {activeNode === node.id && (
                    <motion.div 
                      initial={{ opacity: 0, y: -10, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -10, scale: 0.9 }}
                      className="card-details"
                    >
                      {node.desc}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Interaction Plus Button */}
              <div 
                className="clay-element plus-btn gs-reveal"
                style={{ left: node.x + 100, top: node.y - 15, backgroundColor: activeNode === node.id ? '#10b981' : undefined }}
                onClick={() => setActiveNode(activeNode === node.id ? null : node.id)}
              >
                <motion.div
                  animate={{ rotate: activeNode === node.id ? 45 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Plus className="w-6 h-6" />
                </motion.div>
              </div>

            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}
