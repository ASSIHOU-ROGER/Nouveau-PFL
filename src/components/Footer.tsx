import { MouseEvent, useState } from 'react';
import { Twitter, Linkedin, Github, Instagram, ArrowUpRight, Terminal, Heart, Info, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface FooterProps {
  onScrollToSection: (sectionId: string) => void;
}

export default function Footer({ onScrollToSection }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const [footerAlert, setFooterAlert] = useState<string | null>(null);

  const handleLinkClick = (e: MouseEvent, sectionId: string) => {
    e.preventDefault();
    onScrollToSection(sectionId);
  };

  const triggerAlert = (message: string) => {
    setFooterAlert(message);
    setTimeout(() => {
      setFooterAlert(null);
    }, 5000);
  };

  return (
    <footer className="bg-[#FCF9F4] border-t-3 border-slate-900 pt-20 pb-10 text-slate-800 font-sans relative" id="footer-section">
      <div className="w-full max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-12 gap-12 pb-16">
        
        {/* Left Column: Logo & Socials */}
        <div className="md:col-span-5 space-y-7">
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2.5 group cursor-pointer focus:outline-hidden text-left"
            id="footer-logo-btn"
          >
            <div className="p-2.5 bg-emerald-300 brutalist-border rounded-xl shadow-xs flex items-center justify-center transform group-hover:rotate-6 transition-transform">
              <Terminal className="w-6 h-6 text-slate-900" strokeWidth={2.5} />
            </div>
            <span className="text-2xl md:text-3xl font-black tracking-tight text-slate-900">
              Roger<span className="text-emerald-500">.dev</span>
            </span>
          </button>

          <p className="text-slate-500 font-bold text-base md:text-lg leading-relaxed max-w-sm">
            Traduction de architectures techniques complexes en solutions web réactives et d'une fluidité absolue pour équipes innovantes.
          </p>

          {/* Social Icons */}
          <div className="flex items-center gap-3.5">
            {[
              { icon: <Linkedin className="w-5 h-5" />, link: 'https://www.linkedin.com/in/roger-assihou-090836332/', id: 'linkedin' },
              { icon: <Github className="w-5 h-5" />, link: 'https://github.com/ASSIHOU-ROGER', id: 'github' },
              { icon: <Twitter className="w-5 h-5" />, link: 'https://twitter.com', id: 'twitter' },
              { icon: <Instagram className="w-5 h-5" />, link: 'https://instagram.com', id: 'instagram' },
            ].map((soc) => (
              <motion.a
                key={soc.id}
                href={soc.link}
                target="_blank"
                referrerPolicy="no-referrer"
                whileHover={{ scale: 1.15, rotate: 6 }}
                className="w-10.5 h-10.5 rounded-xl bg-white border-2 border-slate-900 flex items-center justify-center text-slate-900 hover:bg-emerald-400 hover:text-slate-900 brutalist-shadow-sm transition-all active:translate-y-0.5"
                aria-label={`Visit my ${soc.id}`}
                id={`footer-social-${soc.id}`}
              >
                {soc.icon}
              </motion.a>
            ))}
          </div>
        </div>

        {/* Right Columns: Three sections */}
        <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
          
          {/* Projects link column */}
          <div className="space-y-5">
            <h4 className="font-extrabold text-slate-900 text-sm md:text-base uppercase tracking-wider">
              Projets Phares
            </h4>
            <ul className="space-y-3 text-base font-bold text-slate-500">
              <li>
                <a href="#web" onClick={(e) => handleLinkClick(e, 'popular-courses')} className="hover:text-emerald-600 transition-colors inline-flex items-center gap-1 group">
                  <span>SaaS Néo-Brutaliste</span>
                  <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
              <li>
                <a href="#design" onClick={(e) => handleLinkClick(e, 'popular-courses')} className="hover:text-emerald-600 transition-colors inline-flex items-center gap-1 group">
                  <span>Canevas Figma WASM</span>
                  <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
              <li>
                <a href="#data" onClick={(e) => handleLinkClick(e, 'popular-courses')} className="hover:text-emerald-600 transition-colors inline-flex items-center gap-1 group">
                  <span>Analyses D3.js</span>
                  <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
              <li>
                <a href="#mobile" onClick={(e) => handleLinkClick(e, 'popular-courses')} className="hover:text-emerald-600 transition-colors inline-flex items-center gap-1 group">
                  <span>App Mobile Native</span>
                  <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
            </ul>
          </div>

          {/* Core Services column */}
          <div className="space-y-5">
            <h4 className="font-extrabold text-slate-900 text-sm md:text-base uppercase tracking-wider">
              Services
            </h4>
            <ul className="space-y-3 text-base font-bold text-slate-500">
              <li>
                <a href="#services" onClick={(e) => handleLinkClick(e, 'why-choose-us')} className="hover:text-emerald-600 transition-colors">
                  SaaS Development
                </a>
              </li>
              <li>
                <a href="#services" onClick={(e) => handleLinkClick(e, 'why-choose-us')} className="hover:text-emerald-600 transition-colors">
                  Sites Vitrines & Portfolios
                </a>
              </li>
              <li>
                <a href="#services" onClick={(e) => handleLinkClick(e, 'why-choose-us')} className="hover:text-emerald-600 transition-colors">
                  Frontend Engineering
                </a>
              </li>
            </ul>
          </div>

          {/* Connections column */}
          <div className="col-span-2 sm:col-span-1 space-y-5">
            <h4 className="font-extrabold text-slate-900 text-sm md:text-base uppercase tracking-wider">
              Liens Rapides
            </h4>
            <ul className="space-y-3 text-base font-bold text-slate-500">
              <li>
                <a 
                  href="https://github.com/ASSIHOU-ROGER"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-600 transition-colors text-left font-bold"
                >
                  Profil GitHub
                </a>
              </li>
              <li>
                <a 
                  href="https://www.linkedin.com/in/roger-assihou-090836332/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-600 transition-colors text-left font-bold"
                >
                  Profil LinkedIn
                </a>
              </li>
              <li>
                <a 
                  href="mailto:assihoumerveille25@gmail.com"
                  className="hover:text-emerald-600 transition-colors text-left font-bold"
                >
                  Me Contacter
                </a>
              </li>
            </ul>
          </div>

        </div>

      </div>

      {/* Floating System Notification inside Footer to avoid screen alerts */}
      <AnimatePresence>
        {footerAlert && (
          <div className="absolute bottom-28 left-4 right-4 md:left-auto md:right-8 z-40 max-w-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 10 }}
              className="bg-white border-2 border-slate-900 p-5 rounded-xl brutalist-shadow text-slate-800 flex items-start gap-3"
            >
              <Info className="w-5.5 h-5.5 text-[#3b82f6] shrink-0 mt-0.5" />
              <div className="flex-1 text-sm font-bold">
                <p>{footerAlert}</p>
              </div>
              <button 
                onClick={() => setFooterAlert(null)}
                className="p-0.5 bg-slate-100 rounded-lg border border-slate-300 text-slate-500 hover:text-slate-900 hover:bg-slate-200 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Footer Bottom copyright strip */}
      <div className="w-full max-w-7xl mx-auto px-4 pt-10 border-t-2 border-slate-200 mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs md:text-sm font-extrabold text-slate-400">
        <span className="flex items-center gap-1">
          © {currentYear} Roger.dev • Conçu avec passion et rigueur <Heart className="w-4 h-4 text-rose-500 fill-rose-500 animate-pulse" />
        </span>
        <div className="flex gap-6">
          <button onClick={() => triggerAlert("Conformité RGPD & directives de sécurité appliquées.")} className="hover:text-emerald-600 transition-colors cursor-pointer">Mentions Légales</button>
          <button onClick={() => triggerAlert("Données sécurisées localement par le navigateur.")} className="hover:text-emerald-600 transition-colors cursor-pointer">Confidentialité</button>
        </div>
      </div>
    </footer>
  );
}
