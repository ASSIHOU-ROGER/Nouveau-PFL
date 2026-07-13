/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowUp,
  X,
  Sparkles,
  Lock,
  Mail,
  User,
  CheckCircle2,
  Flame,
  ArrowRight,
  Terminal,
  Play
} from 'lucide-react';

import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import PopularCourses from './components/PopularCourses';
import WhyChooseUs from './components/WhyChooseUs';
import CtaBanner from './components/CtaBanner';
import Footer from './components/Footer';
import ThemeToggle from './components/ThemeToggle';
import CertificationsView from './components/CertificationsView';
import ProjectsView from './components/ProjectsView';
import JourneyView from './components/JourneyView';

export default function App() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [viewingCertifications, setViewingCertifications] = useState(false);
  const [viewingProjects, setViewingProjects] = useState(false);
  const [viewingJourney, setViewingJourney] = useState(false);
  const [authModal, setAuthModal] = useState<{ isOpen: boolean; mode: 'login' | 'signup' }>({
    isOpen: false,
    mode: 'login'
  });

  // Form variables
  const [emailInput, setEmailInput] = useState('assihoumerveille25@gmail.com');
  const [nameInput, setNameInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('••••••••••••');
  const [authSuccess, setAuthSuccess] = useState(false);

  // Scroll to top when view changes
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [viewingCertifications, viewingProjects, viewingJourney]);

  // Monitor scroll for back-to-top button
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleOpenAuth = (mode: 'login' | 'signup') => {
    setAuthModal({ isOpen: true, mode });
    setAuthSuccess(false);
    if (mode === 'signup') {
      setNameInput('Roger');
    }
  };

  const handleAuthSubmit = (e: FormEvent) => {
    e.preventDefault();
    setAuthSuccess(true);
    setTimeout(() => {
      setAuthModal({ isOpen: false, mode: 'login' });
      setAuthSuccess(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen text-slate-900 selection:bg-yellow-200 selection:text-slate-900 relative">

      <AnimatePresence mode="wait">
        {viewingCertifications ? (
          <motion.div
            key="certs-view"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <CertificationsView onBack={() => setViewingCertifications(false)} />
          </motion.div>
        ) : viewingProjects ? (
          <motion.div
            key="projects-view"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <ProjectsView onBack={() => setViewingProjects(false)} />
          </motion.div>
        ) : viewingJourney ? (
          <motion.div
            key="journey-view"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <JourneyView onBack={() => setViewingJourney(false)} />
          </motion.div>
        ) : (
          <motion.div
            key="main-landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {/* 1. Sticky Navigation Header */}
            <Header
              onScrollToSection={handleScrollToSection}
              onOpenAuthModal={handleOpenAuth}
            />

            {/* 2. Page main body contents */}
            <main className="relative z-10">

              {/* Hero Area */}
              <Hero
                onStartFree={() => handleOpenAuth('signup')}
                onViewJourney={() => setViewingJourney(true)}
              />

              {/* About "À propos" Section */}
              <About
                onContactClick={() => handleScrollToSection('cta-banner')}
                onViewCertifications={() => setViewingCertifications(true)}
                onViewJourney={() => setViewingJourney(true)}
              />

              {/* Popular Courses Section */}
              <PopularCourses onViewAllProjects={() => setViewingProjects(true)} />

              {/* Why Choose Us features */}
              <WhyChooseUs />

              {/* Conversion CTA Banner with Pricing plans options */}
              <CtaBanner />

            </main>

            {/* 3. Global Footer element */}
            <Footer onScrollToSection={handleScrollToSection} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* 4. Scroll To Top Back button */}
      <AnimatePresence>
        {showScrollTop && !viewingCertifications && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-6 right-6 z-40 bg-yellow-300 hover:bg-yellow-200 rounded-xl p-3.5 border-2 border-slate-900 brutalist-shadow-sm hover:brutalist-shadow neo-transition cursor-pointer"
            aria-label="Scroll Back to Top"
            id="back-to-top-btn"
          >
            <ArrowUp className="w-5 h-5 text-slate-900" strokeWidth={3} />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Floating Theme Switcher */}
      <div className="fixed bottom-6 left-6 z-40">
        <ThemeToggle />
      </div>

      {/* 5. Custom Brutalist Authentication Modal */}
      <AnimatePresence>
        {authModal.isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">

            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white brutalist-border rounded-2xl w-full max-w-md overflow-hidden brutalist-shadow-lg"
            >
              {/* Header banner top */}
              <div className="bg-emerald-500 text-slate-900 px-6 py-4.5 border-b-3 border-slate-900 flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <Terminal className="w-5 h-5" />
                  <span className="font-extrabold text-sm uppercase tracking-wider">
                    {authModal.mode === 'login' ? 'Portail Sandbox de Roger' : 'Profil Développeur'}
                  </span>
                </div>
                <button
                  onClick={() => setAuthModal({ isOpen: false, mode: 'login' })}
                  className="p-1 px-1.5 text-slate-900 bg-white border-2 border-slate-900 rounded-lg hover:bg-slate-100 brutalist-shadow-sm active:translate-y-0.5 neo-transition cursor-pointer"
                  id="auth-modal-close"
                >
                  <X className="w-5 h-5" strokeWidth={2.5} />
                </button>
              </div>

              {/* Form container body */}
              <div className="p-6 md:p-8 space-y-6">

                {authSuccess ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-12 flex flex-col items-center justify-center text-center space-y-4"
                  >
                    <CheckCircle2 className="w-16 h-16 text-emerald-500 animate-bounce" strokeWidth={2.5} />
                    <div className="space-y-1">
                      <h4 className="text-xl font-black text-slate-950">Synchronisation Réussie !</h4>
                      <p className="text-sm text-slate-400 font-bold">Chargement des accès d’administration biométriques...</p>
                    </div>
                  </motion.div>
                ) : (
                  <form onSubmit={handleAuthSubmit} className="space-y-5">

                    {authModal.mode === 'signup' && (
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs md:text-sm font-black text-slate-700 uppercase flex items-center gap-1.5">
                          <User className="w-4 h-4" />
                          <span>Nom d'utilisateur</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={nameInput}
                          onChange={(e) => setNameInput(e.target.value)}
                          placeholder="ex. Céline"
                          className="px-4 py-2.5 bg-slate-50 border-2 border-slate-900 rounded-xl font-semibold text-base focus:outline-hidden focus:bg-white"
                        />
                      </div>
                    )}

                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs md:text-sm font-black text-slate-700 uppercase flex items-center gap-1.5">
                        <Mail className="w-4 h-4" />
                        <span>E-mail Développeur</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={emailInput}
                        onChange={(e) => setEmailInput(e.target.value)}
                        placeholder="vous@domaine.com"
                        className="px-4 py-2.5 bg-slate-50 border-2 border-slate-900 rounded-xl font-semibold text-base focus:outline-hidden focus:bg-white"
                        id="auth-email-input"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs md:text-sm font-black text-slate-700 uppercase flex items-center gap-1.5">
                        <Lock className="w-4 h-4" />
                        <span>Clé Token Sandbox</span>
                      </label>
                      <input
                        type="password"
                        required
                        value={passwordInput}
                        onChange={(e) => setPasswordInput(e.target.value)}
                        placeholder="••••••••••••"
                        className="px-4 py-2.5 bg-slate-50 border-2 border-slate-900 rounded-xl font-semibold text-base focus:outline-hidden focus:bg-white"
                        id="auth-password-input"
                      />
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-900 font-extrabold py-4 rounded-xl border-2 border-slate-900 brutalist-shadow-sm hover:brutalist-shadow active:translate-y-0.5 neo-transition flex items-center justify-center gap-2 text-base cursor-pointer"
                        id="auth-submit-btn"
                      >
                        <span>{authModal.mode === 'login' ? 'Accéder au Bureau d’Admin' : 'Générer un Nœud Sécurisé'}</span>
                        <ArrowRight className="w-5 h-5" strokeWidth={2.5} />
                      </button>
                    </div>

                    {/* Footer toggles */}
                    <div className="text-center pt-4 border-t-2 border-slate-100 text-xs md:text-sm font-bold text-slate-400">
                      {authModal.mode === 'login' ? (
                        <p>
                          Pas encore de compte configuré ?{' '}
                          <button
                            type="button"
                            onClick={() => setAuthModal({ isOpen: true, mode: 'signup' })}
                            className="text-emerald-600 hover:underline cursor-pointer font-black"
                            id="switch-to-signup"
                          >
                            Instancier un Profil
                          </button>
                        </p>
                      ) : (
                        <p>
                          Déjà détenteur de jetons d'accès ?{' '}
                          <button
                            type="button"
                            onClick={() => setAuthModal({ isOpen: true, mode: 'login' })}
                            className="text-emerald-600 hover:underline cursor-pointer font-black"
                            id="switch-to-login"
                          >
                            Se connecter ici
                          </button>
                        </p>
                      )}
                    </div>

                  </form>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
