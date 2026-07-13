import { useState } from 'react';
import { BookOpen, Menu, X, Code } from 'lucide-react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'motion/react';
import ThemeToggle from './ThemeToggle';

interface HeaderProps {
  onScrollToSection: (sectionId: string) => void;
  onOpenAuthModal: (mode: 'login' | 'signup') => void;
}

export default function Header({ onScrollToSection, onOpenAuthModal }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();

  // Smart header: hide on scroll down, show on scroll up (after the Hero section)
  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() || 0;
    
    // Always show when at the very top (Hero section)
    if (latest < 200) {
      setHidden(false);
    } 
    // Hide when scrolling down past the top
    else if (latest > previous && latest > 200) {
      setHidden(true);
      if (isMobileMenuOpen) setIsMobileMenuOpen(false);
    } 
    // Show when scrolling up
    else {
      setHidden(false);
    }
  });

  const navItems = [
    { label: 'À propos', sectionId: 'about-section' },
    { label: 'Projets', sectionId: 'popular-courses' },
    { label: 'Services', sectionId: 'why-choose-us' },
    { label: 'Contact', sectionId: 'cta-banner' },
  ];

  const handleNavClick = (sectionId: string) => {
    setIsMobileMenuOpen(false);
    onScrollToSection(sectionId);
  };

  return (
    <motion.header 
      variants={{
        visible: { opacity: 1, y: 0 },
        hidden: { opacity: 0, y: "-100%" }
      }}
      initial="visible"
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: 'easeInOut' }}
      className="w-full max-w-7xl mx-auto px-4 pt-6 pb-2 sticky top-0 z-40 bg-transparent"
    >
      {/* Main horizontal header box matching the layout of the screenshot */}
      <div className="w-full bg-white brutalist-border rounded-xl md:rounded-2xl px-4 md:px-8 py-3.5 md:py-5 flex items-center justify-between brutalist-shadow-sm hover:brutalist-shadow transition-all duration-300">
        {/* Logo / Brand */}
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-2.5 md:gap-3.5 group cursor-pointer text-left focus:outline-hidden"
          id="header-logo-btn"
        >
          <div className="p-2.5 bg-emerald-300 brutalist-border-thin rounded-lg shadow-xs flex items-center justify-center transform group-hover:rotate-12 group-hover:scale-110 transition-transform duration-200">
            <Code className="w-6 h-6 text-slate-900" strokeWidth={2.5} />
          </div>
          <span className="text-2xl md:text-3xl font-black tracking-tight text-slate-900">
            Roger<span className="text-emerald-500">.dev</span>
          </span>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-10 font-bold text-slate-700">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => handleNavClick(item.sectionId)}
              className="hover:text-emerald-600 transition-colors duration-200 cursor-pointer text-base md:text-lg focus:outline-hidden relative after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 hover:after:w-full after:bg-emerald-500 after:transition-all hover:scale-105 transform active:scale-95 duration-150"
              id={`nav-link-${item.label.toLowerCase()}`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-5">
          <button
            onClick={() => handleNavClick('cta-banner')}
            className="bg-emerald-500 hover:bg-emerald-400 text-slate-900 font-extrabold px-6 py-3 rounded-lg brutalist-border-thin brutalist-shadow-sm hover:brutalist-shadow-md hover:-translate-y-0.5 active:translate-y-0 active:brutalist-shadow-sm neo-transition cursor-pointer text-base"
            id="desktop-start-free-btn"
          >
            Créons un projet ➔
          </button>
        </div>

        {/* Mobile menu trigger */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 text-slate-800 hover:text-slate-900 focus:outline-hidden brutalist-border-thin rounded-lg bg-slate-50 cursor-pointer"
          aria-label="Toggle Menu"
          id="mobile-menu-toggle-btn"
        >
          {isMobileMenuOpen ? (
            <X className="w-5 h-5" strokeWidth={2.5} />
          ) : (
            <Menu className="w-5 h-5" strokeWidth={2.5} />
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            className="absolute top-[88px] left-4 right-4 z-40 md:hidden bg-white brutalist-border rounded-xl p-6 brutalist-shadow"
          >
            <div className="flex flex-col gap-4 font-bold text-lg text-slate-800">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => handleNavClick(item.sectionId)}
                  className="w-full text-left py-2 border-b border-slate-100 hover:text-emerald-600 transition-colors text-lg"
                  id={`mobile-nav-link-${item.label.toLowerCase()}`}
                >
                  {item.label}
                </button>
              ))}
              <div className="h-[1px] bg-slate-200 my-2" />
              <div className="flex flex-col gap-3 pt-2">
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    handleNavClick('cta-banner');
                  }}
                  className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-900 font-extrabold py-3 rounded-lg brutalist-border-thin brutalist-shadow-sm text-base text-center"
                  id="mobile-signup-btn"
                >
                  Créons un projet
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
