import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Calendar, Mail, FileCheck, X, Compass, ExternalLink, ArrowRight, Download, Eye, ArrowLeft } from 'lucide-react';
import { FlyText } from './ui/fly-text';
// @ts-ignore
import rogerPortrait from '../assets/roger-portrait.png';

interface AboutProps {
  onContactClick: () => void;
  onViewCertifications: () => void;
  onViewJourney: () => void;
}

export default function About({ onContactClick, onViewCertifications, onViewJourney }: AboutProps) {
  const [activeCertModal, setActiveCertModal] = useState(false);
  const [activeEventsModal, setActiveEventsModal] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [imageSrc, setImageSrc] = useState(rogerPortrait);

  // Custom states for interactive certification options
  const [selectedCert, setSelectedCert] = useState<{
    title: string;
    issuer: string;
    date: string;
    image: string;
    pdf: string;
  } | null>(null);
  const [viewingImage, setViewingImage] = useState<string | null>(null);

  // Fallback handler if local images aren't present yet (user requested to leave slots/placeholders)
  const imagePlaceholderClass = "inline-flex items-center justify-center w-12 h-8 md:w-16 md:h-10 bg-yellow-300 rounded-lg border-2 border-slate-900 shadow-sm overflow-hidden relative mx-1 md:mx-2 group transform -rotate-2 hover:rotate-3 transition-transform duration-250 cursor-pointer";

  const certifications = [
    { 
      title: "Diplôme National de Génie Logiciel", 
      issuer: "Institut de Formation et de Recherche en Informatique (IFRI)", 
      date: "2025",
      image: "/certs/roger_assihou_ifri_2025.svg",
      pdf: "/certs/roger_assihou_ifri_2025.pdf"
    },
    { 
      title: "Advanced Frontend Architect & Performance", 
      issuer: "TechDesign Global Board", 
      date: "2026",
      image: "/certs/roger_assihou_frontend_2026.svg",
      pdf: "/certs/roger_assihou_frontend_2026.pdf"
    },
    { 
      title: "AI Integration & Large Language Models Associate", 
      issuer: "Google Cloud Sandbox Program", 
      date: "2026",
      image: "/certs/roger_assihou_ai_google_2026.svg",
      pdf: "/certs/roger_assihou_ai_google_2026.pdf"
    },
    { 
      title: "Responsive & Modern Web Design certification", 
      issuer: "Creative Engineering Academy", 
      date: "2024",
      image: "/certs/roger_assihou_webdesign_2024.svg",
      pdf: "/certs/roger_assihou_webdesign_2024.pdf"
    },
  ];

  const events = [
    { date: "22 Juin 2026", title: "Cotonou Tech Hackathon", role: "Finaliste - Moteur Vectoriel de Présentation" },
    { date: "15 Juillet 2026", title: "Web Performance Webinar", role: "Intervenant - Hydratation & Optimisation des assets" },
    { date: "10 Août 2026", title: "Salon de l'Intégration Numérique Bénin", role: "Présentateur - SaaS Éco-conçus" },
  ];

  return (
    <section className="bg-[#FAF8F5] py-20 md:py-32 border-b-3 border-slate-900 font-sans relative overflow-hidden" id="about-section">
      {/* Decorative design grid elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-100 opacity-20 blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-100 opacity-30 blur-3xl -z-10" />

      <div className="w-full max-w-7xl mx-auto px-4">
        
        {/* Main Section Content: Portrait Photo & Bio Bio Text */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          
          {/* Portrait Photo Container with Rounded Frame & Curly Pointer Arrow */}
          <div className="lg:col-span-5 flex justify-center relative">
            <div className="relative w-full max-w-[340px] aspect-[4/5]">
              {/* Backing structural layer for 3D Neo-Brutalist shadow */}
              <div className="absolute inset-0 bg-slate-900 rounded-[32px] translate-x-3.5 translate-y-3.5" />
              
              {/* Main frame card wrapper */}
              <div className="absolute inset-0 bg-emerald-100 border-3 border-slate-900 rounded-[32px] overflow-hidden group flex flex-col justify-between p-1.5 bg-gradient-to-b from-[#DCFCE7] to-[#FAF8F5]">
                {/* Visual empty slot indicating the image area exactly like on the capture */}
                <div className="relative w-full h-full rounded-[26px] overflow-hidden bg-slate-50 border-2 border-slate-900 flex flex-col items-center justify-center text-center">
                  <img 
                    src={rogerPortrait} 
                    alt="Roger Portrait" 
                    className="absolute inset-0 w-full h-full object-cover rounded-[25px] group-hover:scale-105 transition-transform duration-300 z-10" 
                  />
                </div>
              </div>

              {/* Blue hand-drawn pointer arrow pointing from image card to bio text (Styled SVG inline) */}
              <div className="absolute -right-10 top-1/4 hidden lg:block z-20 pointer-events-none transform translate-x-2">
                <svg className="w-16 h-16 text-blue-500 animate-pulse" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M10 20C20 40 45 45 80 50M80 50C70 42 72 38 68 35M80 50C72 58 70 54 65 60" 
                    stroke="currentColor" 
                    strokeWidth="3.5" 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Bio text detail block */}
          <div className="lg:col-span-7 space-y-8">
            <motion.div 
              whileHover={{ scale: 1.05, rotate: -2, x: 5 }}
              transition={{ type: 'spring', stiffness: 350, damping: 15 }}
              className="font-display italic text-emerald-600 text-3xl md:text-5xl font-black select-none block tracking-tight cursor-default origin-left transition-colors hover:text-emerald-500"
            >
              <FlyText windStrength={200} windAngle={180} scatter={20} gustiness={0.5}>
                à propos.
              </FlyText>
            </motion.div>

            {/* Custom stylized paragraph matching screenshot annotations */}
            <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-[1.3] tracking-tight">
              Je suis développeur Full Stack basé à <span className="underline decoration-yellow-400 decoration-3">Cotonou, Bénin</span>. 
              Spécialisé en{' '}
              <motion.span 
                whileHover={{ scale: 1.08, rotate: 2 }}
                transition={{ type: 'spring', stiffness: 400, damping: 10 }}
                className="inline-block bg-slate-900 text-white px-3 py-1 rounded-lg font-black tracking-wide transform -rotate-1 brutalist-shadow-sm text-xl md:text-2xl cursor-pointer"
              >
                Frontend Engineering
              </motion.span>
              , je construis des sites et des apps que les gens ont envie d'utiliser —{' '}
              <span className="text-slate-800 font-black decoration-emerald-400 decoration-wavy underline">
                code propre, design pensé, vrai souci du détail
              </span>
              . Études en Génie Logiciel à l'
              <span className="border-b-2 border-slate-900 font-bold text-slate-800">
                Institut de Formation et de Recherche en Informatique (IFRI)
              </span>
              ,{' '}
              <motion.span 
                whileHover={{ scale: 1.1, rotate: -3 }}
                transition={{ type: 'spring', stiffness: 300, damping: 12 }}
                className="bg-emerald-200 text-slate-900 font-black px-2 py-0.5 rounded-sm inline-block transform rotate-1 cursor-pointer"
              >
                passionné d'IA
              </motion.span>{' '}
              et de produits qui{' '}
              <motion.span 
                whileHover={{ scale: 1.1, rotate: 3 }}
                transition={{ type: 'spring', stiffness: 300, damping: 12 }}
                className="bg-blue-500 text-white font-black px-3.5 py-1 rounded-sm inline-block md:inline transform -rotate-1 shadow-xs tracking-wide cursor-pointer"
              >
                sortent du lot.
              </motion.span>
            </p>

            {/* Sub actions buttons underneath bio */}
            <div className="flex flex-wrap gap-4 pt-4">
              <button
                onClick={onContactClick}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-slate-900 text-white hover:bg-slate-800 font-black text-sm md:text-base rounded-full brutalist-shadow-sm hover:brutalist-shadow hover:-translate-y-0.5 active:translate-y-0 active:brutalist-shadow-sm transition-all cursor-pointer"
                id="about-contact-btn"
              >
                <span>✦ Get in touch ✦</span>
              </button>
              
              <button
                onClick={onViewJourney}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-white text-slate-900 hover:bg-slate-50 border-2 border-slate-900 font-black text-sm md:text-base rounded-full brutalist-shadow-sm hover:brutalist-shadow hover:-translate-y-0.5 active:translate-y-0 active:brutalist-shadow-sm transition-all cursor-pointer"
                id="about-journey-btn"
              >
                <span>✦ Voir mon parcours ✦</span>
              </button>
            </div>
          </div>

        </div>

        {/* Separator block title // skills */}
        <div className="border-t-3 border-dashed border-slate-300 pt-16 flex flex-col items-center justify-center text-center">
          <span className="font-mono text-slate-400 text-lg md:text-xl font-bold tracking-wider mb-10 block select-none">
            // skills
          </span>

          {/* Interactive Responsive Grid of big skills titles with Image layout slots */}
          <div className="w-full max-w-5xl space-y-8 md:space-y-12 pb-12">
            
            {/* Skill text line 1: Web [Slot] development */}
            <motion.div 
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
              className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 font-black text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-slate-950 uppercase tracking-tight cursor-default group"
            >
              <motion.span 
                whileHover={{ scale: 1.08, rotate: -2, color: "#10B981" }} 
                className=""
              >
                <FlyText windStrength={80} windAngle={90} scatter={15} gustiness={0.3}>Web</FlyText>
              </motion.span>
              <div className={imagePlaceholderClass}>
                <img 
                  src="/src/assets/skills-web.png" 
                  alt="" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform" 
                  onError={(e) => { e.currentTarget.style.display = 'none'; }} 
                />
                <span className="text-xl md:text-2xl relative z-10 select-none group-hover:animate-bounce">🖱️</span>
              </div>
              <motion.span 
                whileHover={{ scale: 1.08, rotate: 2, color: "#2563EB" }} 
                className="font-normal lowercase font-sans text-slate-800 font-black"
              >
                <FlyText windStrength={80} windAngle={90} scatter={15} gustiness={0.3}>développement</FlyText>
              </motion.span>
            </motion.div>

            {/* Skill text line 2: Responsive [Slot] Design */}
            <motion.div 
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
              className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 font-black text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-slate-950 uppercase tracking-tight cursor-default group"
            >
              <motion.span 
                whileHover={{ scale: 1.08, rotate: -1.5, color: "#2563EB" }} 
                className=""
              >
                <FlyText windStrength={80} windAngle={90} scatter={15} gustiness={0.3}>Responsive</FlyText>
              </motion.span>
              <div className={imagePlaceholderClass}>
                <img 
                  src="/src/assets/skills-responsive.png" 
                  alt="" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform" 
                  onError={(e) => { e.currentTarget.style.display = 'none'; }} 
                />
                <span className="text-xl md:text-2xl relative z-10 select-none group-hover:animate-spin">💻</span>
              </div>
              <motion.span 
                whileHover={{ scale: 1.08, rotate: 1.5, color: "#10B981" }} 
                className="font-normal lowercase font-sans text-slate-800 font-black"
              >
                <FlyText windStrength={80} windAngle={90} scatter={15} gustiness={0.3}>Conception</FlyText>
              </motion.span>
            </motion.div>

            {/* Skill text line 3: 3D web [Slot] Studies */}
            <motion.div 
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
              className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 font-black text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-slate-950 uppercase tracking-tight cursor-default group"
            >
              <motion.span 
                whileHover={{ scale: 1.08, rotate: -2, color: "#D97706" }} 
                className=""
              >
                <FlyText windStrength={80} windAngle={90} scatter={15} gustiness={0.3}>Web 3D</FlyText>
              </motion.span>
              <div className={imagePlaceholderClass}>
                <img 
                  src="/src/assets/skills-3d.png" 
                  alt="" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform" 
                  onError={(e) => { e.currentTarget.style.display = 'none'; }} 
                />
                <span className="text-xl md:text-2xl relative z-10 select-none group-hover:animate-pulse">🧠</span>
              </div>
              <motion.span 
                whileHover={{ scale: 1.08, rotate: 2, color: "#E11D48" }} 
                className="font-normal lowercase font-sans text-slate-800 font-black"
              >
                <FlyText windStrength={80} windAngle={90} scatter={15} gustiness={0.3}>Études</FlyText>
              </motion.span>
            </motion.div>

            {/* Skill text line 4: Creative [Slot] coding */}
            <motion.div 
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
              className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 font-black text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-slate-950 uppercase tracking-tight cursor-default group"
            >
              <motion.span 
                whileHover={{ scale: 1.08, rotate: -1.5, color: "#DB2777" }} 
                className=""
              >
                <FlyText windStrength={80} windAngle={90} scatter={15} gustiness={0.3}>Créatif</FlyText>
              </motion.span>
              <div className={imagePlaceholderClass}>
                <img 
                  src="/src/assets/skills-creative.png" 
                  alt="" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform" 
                  onError={(e) => { e.currentTarget.style.display = 'none'; }} 
                />
                <span className="text-xl md:text-2xl relative z-10 select-none group-hover:rotate-12">💡</span>
              </div>
              <motion.span 
                whileHover={{ scale: 1.08, rotate: 1.5, color: "#7C3AED" }} 
                className="font-normal lowercase font-sans text-slate-800 font-black"
              >
                <FlyText windStrength={80} windAngle={90} scatter={15} gustiness={0.3}>codage</FlyText>
              </motion.span>
            </motion.div>

            {/* Skill text line 5: Solid [Slot] architecture */}
            <motion.div 
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
              className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 font-black text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-slate-950 uppercase tracking-tight cursor-default group"
            >
              <motion.span 
                whileHover={{ scale: 1.08, rotate: -2, color: "#059669" }} 
                className=""
              >
                <FlyText windStrength={80} windAngle={90} scatter={15} gustiness={0.3}>Solide</FlyText>
              </motion.span>
              <div className={imagePlaceholderClass}>
                <img 
                  src="/src/assets/skills-solid.png" 
                  alt="" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform" 
                  onError={(e) => { e.currentTarget.style.display = 'none'; }} 
                />
                <span className="text-xl md:text-2xl relative z-10 select-none group-hover:scale-125">🐯</span>
              </div>
              <motion.span 
                whileHover={{ scale: 1.08, rotate: 2, color: "#D97706" }} 
                className="font-normal lowercase font-sans text-slate-800 font-black"
              >
                <FlyText windStrength={80} windAngle={90} scatter={15} gustiness={0.3}>architecture</FlyText>
              </motion.span>
            </motion.div>

          </div>

          {/* Lime highlighting interactive button for Certifications */}
          <div className="w-full flex justify-center md:justify-end max-w-5xl pt-10">
            <button
              onClick={onViewCertifications}
              className="bg-yellow-350 bg-[#E0F83F] hover:bg-[#D4EF2E] text-slate-950 font-black px-8 py-4 rounded-xl border-3 border-slate-950 brutalist-shadow-sm hover:brutalist-shadow hover:-translate-y-0.5 active:translate-y-0 active:brutalist-shadow-sm neo-transition cursor-pointer text-base md:text-lg flex items-center gap-3"
              id="view-certifications-btn"
            >
              <span>View my certifications</span>
              <span className="text-xl">↘</span>
            </button>
          </div>

        </div>

      </div>

      {/* Certification Modals Popup (Brutalist card overlay) */}
      <AnimatePresence>
        {activeCertModal && (
          <div 
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/40 backdrop-blur-xs cursor-pointer"
            onClick={() => {
              setActiveCertModal(false);
              setSelectedCert(null); // Reset selection when closing the whole modal structure
            }}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white brutalist-border rounded-2xl w-full max-w-lg overflow-hidden brutalist-shadow-lg cursor-default"
            >
              {/* Modal header banner top */}
              <div className="bg-[#E0F83F] text-slate-950 px-6 py-4.5 border-b-3 border-slate-950 flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <FileCheck className="w-5 h-5 text-slate-950" />
                  <span className="font-extrabold text-sm uppercase tracking-wider">{selectedCert ? "Détails Certification" : "Certifications & Diplômes"}</span>
                </div>
                <button
                  onClick={() => {
                    setActiveCertModal(false);
                    setSelectedCert(null); // Reset selection when closing
                  }}
                  className="p-1 px-1.5 text-slate-950 bg-white border-2 border-slate-950 rounded-lg hover:bg-slate-100 brutalist-shadow-sm active:translate-y-0.5 neo-transition cursor-pointer"
                  id="cert-modal-close"
                >
                  <X className="w-5 h-5" strokeWidth={2.5} />
                </button>
              </div>

              {/* Modal Contents list / details choice */}
              <div className="p-6 md:p-8 space-y-6">
                
                {selectedCert ? (
                  <div className="space-y-6">
                    {/* Back header button */}
                    <button
                      type="button"
                      onClick={() => setSelectedCert(null)}
                      className="inline-flex items-center gap-2 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 border-2 border-slate-900 rounded-lg text-slate-950 font-black text-xs hover:translate-x-0.5 hover:translate-y-0.5 transition-all cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" strokeWidth={3} />
                      <span>← Retour aux diplômes</span>
                    </button>

                    <div className="bg-[#FAF8F5] border-2 border-slate-900 p-5 rounded-xl space-y-2">
                      <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest block font-mono">// certification info</span>
                      <h4 className="font-extrabold text-slate-950 text-base leading-tight">{selectedCert.title}</h4>
                      <p className="text-xs font-bold text-slate-500">{selectedCert.issuer}</p>
                      <div className="pt-1">
                        <span className="inline-block px-2 py-0.5 bg-emerald-100 border border-emerald-300 text-[10px] font-black text-emerald-800 rounded">
                          Année d'obtention : {selectedCert.date}
                        </span>
                      </div>
                    </div>

                    {/* Dual options: Voir et Télécharger */}
                    <div className="grid grid-cols-2 gap-4">
                      {/* OPTION 1: VOIR */}
                      <button
                        type="button"
                        onClick={() => setViewingImage(selectedCert.image)}
                        className="bg-emerald-500 hover:bg-[#10B981] text-slate-950 font-extrabold py-3.5 px-4 rounded-xl border-2 border-slate-950 brutalist-shadow-sm hover:translate-x-0.5 hover:translate-y-0.5 transition-all text-sm flex flex-col items-center justify-center gap-2 cursor-pointer"
                      >
                        <Eye className="w-5 h-5 text-slate-950" strokeWidth={2.5} />
                        <span className="font-black">Voir</span>
                        <span className="text-[9px] text-slate-800 font-bold">(Image)</span>
                      </button>

                      {/* OPTION 2: TELECHARGER */}
                      <a
                        href={selectedCert.pdf}
                        download={`Roger_Assihou_Certificat_${selectedCert.title.replace(/\s+/g, '_')}.pdf`}
                        onClick={(e) => e.stopPropagation()}
                        className="bg-[#E0F83F] hover:bg-[#D4EF2E] text-slate-950 font-extrabold py-3.5 px-4 rounded-xl border-2 border-slate-950 brutalist-shadow-sm hover:translate-x-0.5 hover:translate-y-0.5 transition-all text-sm flex flex-col items-center justify-center gap-2 cursor-pointer text-center"
                      >
                        <Download className="w-5 h-5 text-slate-950" strokeWidth={2.5} />
                        <span className="font-black">Télécharger</span>
                        <span className="text-[9px] text-slate-800 font-bold">(PDF)</span>
                      </a>
                    </div>

                    {/* Quick miniature frame */}
                    <div className="border-2 border-slate-900 rounded-xl overflow-hidden aspect-video relative bg-slate-50 flex items-center justify-center">
                      <img 
                        src={selectedCert.image} 
                        alt="Miniature" 
                        className="w-full h-full object-contain"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-slate-950/60 py-1 text-center text-white text-[9px] font-bold">
                        Aperçu miniature de l'accréditation
                      </div>
                    </div>
                  </div>
                ) : (
                  <>
                    <p className="text-sm font-bold text-slate-500 bg-slate-50 border-2 border-slate-100 p-3 rounded-lg">
                      Voici les diplômes universitaires et accréditations majeures soutenant mon expertise d'ingénierie logicielle. Cliquez sur l'un d'eux pour voir ou télécharger.
                    </p>
                    <div className="space-y-4 max-h-[50vh] overflow-y-auto pr-1">
                      {certifications.map((cert, index) => (
                        <div 
                          key={index} 
                          onClick={() => setSelectedCert(cert)}
                          className="bg-white border-2 border-slate-900 p-4 rounded-xl brutalist-shadow-xs flex items-start gap-4 cursor-pointer hover:border-[#10B981] hover:bg-slate-50 hover:translate-x-0.5 hover:translate-y-0.5 transition-all select-none"
                        >
                          <div className="p-2 bg-emerald-100 border border-slate-900 rounded-md shrink-0">
                            <Sparkles className="w-4 h-4 text-emerald-700 fill-emerald-400" />
                          </div>
                          <div className="space-y-0.5 grow">
                            <h4 className="font-black text-slate-950 text-base">{cert.title}</h4>
                            <p className="text-xs font-bold text-slate-500">{cert.issuer}</p>
                            <div className="flex items-center justify-between gap-2 mt-2">
                              <span className="inline-block px-1.5 py-0.5 bg-slate-100 border border-slate-200 text-[10px] font-black text-slate-600 rounded">
                                Date d'obtention : {cert.date}
                              </span>
                              <span className="text-[#10B981] font-extrabold text-[10px] uppercase tracking-wider flex items-center gap-1">
                                Options ➔
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Explicit close button in the footer area */}
                    <button
                      type="button"
                      onClick={() => {
                        setActiveCertModal(false);
                        setSelectedCert(null);
                      }}
                      className="w-full mt-2 bg-slate-950 text-white font-extrabold py-3.5 border-3 border-slate-950 rounded-xl hover:bg-slate-800 transition-colors cursor-pointer text-center duration-150 shadow-[4px_4px_0px_0px_rgba(224,248,63,1)] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 active:translate-x-0 active:translate-y-0"
                    >
                      Fermer les certifications
                    </button>
                  </>
                )}

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Events Timeline Modals Popup */}
      <AnimatePresence>
        {activeEventsModal && (
          <div 
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/40 backdrop-blur-xs cursor-pointer"
            onClick={() => setActiveEventsModal(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white brutalist-border rounded-2xl w-full max-w-lg overflow-hidden brutalist-shadow-lg cursor-default"
            >
              {/* Modal header banner top */}
              <div className="bg-sky-400 text-slate-950 px-6 py-4.5 border-b-3 border-slate-950 flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-slate-950" />
                  <span className="font-extrabold text-sm uppercase tracking-wider">Mon Agenda & Événements</span>
                </div>
                <button
                  onClick={() => setActiveEventsModal(false)}
                  className="p-1 px-1.5 text-slate-950 bg-white border-2 border-slate-950 rounded-lg hover:bg-slate-100 brutalist-shadow-sm active:translate-y-0.5 neo-transition cursor-pointer"
                  id="events-modal-close"
                >
                  <X className="w-5 h-5" strokeWidth={2.5} />
                </button>
              </div>

              {/* Modal Contents list */}
              <div className="p-6 md:p-8 space-y-6">
                <p className="text-sm font-bold text-slate-500 bg-slate-50 border-2 border-slate-100 p-3 rounded-lg">
                  Retrouvez-moi ou réservez mon intervention technique lors de ces prochains événements de l'écosystème web.
                </p>
                <div className="space-y-4 max-h-[50vh] overflow-y-auto pr-1">
                  {events.map((evt, index) => (
                    <div key={index} className="bg-white border-2 border-slate-900 p-4 rounded-xl brutalist-shadow-xs flex gap-4">
                      <div className="px-3 py-1.5 bg-sky-100 border border-slate-900 rounded-lg h-fit text-center shrink-0">
                        <span className="block text-[10px] font-black text-sky-800 uppercase">Prochain</span>
                        <Calendar className="w-4 h-4 text-sky-700 mx-auto mt-0.5" />
                      </div>
                      <div className="space-y-1">
                        <div className="text-xs font-extrabold text-emerald-600 block">{evt.date}</div>
                        <h4 className="font-black text-slate-950 text-base">{evt.title}</h4>
                        <p className="text-xs font-bold text-slate-500">{evt.role}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Explicit close button in the footer area */}
                <button
                  type="button"
                  onClick={() => setActiveEventsModal(false)}
                  className="w-full mt-2 bg-slate-950 text-white font-extrabold py-3.5 border-3 border-slate-950 rounded-xl hover:bg-slate-800 transition-colors cursor-pointer text-center duration-150 shadow-[4px_4px_0px_0px_rgba(56,189,248,1)] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 active:translate-x-0 active:translate-y-0"
                >
                  Fermer l'agenda
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Visual Lightbox Modal for fullscreen image viewing */}
      <AnimatePresence>
        {viewingImage && (
          <div 
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md cursor-pointer"
            onClick={() => setViewingImage(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-white border-3 border-slate-900 rounded-2xl overflow-hidden brutalist-shadow-lg cursor-default aspect-[4/3] max-h-[90vh] flex flex-col"
            >
              {/* Top info ribbon */}
              <div className="bg-slate-950 text-white px-5 py-3 border-b-2 border-slate-900 flex justify-between items-center">
                <span className="text-xs md:text-sm font-black uppercase tracking-wider text-[#E0F83F]">Aperçu de la Certification de Roger</span>
                <button
                  type="button"
                  onClick={() => setViewingImage(null)}
                  className="bg-rose-500 text-slate-950 font-black border-2 border-slate-950 hover:bg-rose-400 rounded-lg p-1.5 flex items-center justify-center cursor-pointer hover:scale-105"
                >
                  <X className="w-4 h-4" strokeWidth={3} />
                </button>
              </div>

              {/* Responsive SVG/Image Container */}
              <div className="flex-1 overflow-auto bg-slate-100 p-4 flex items-center justify-center">
                <img 
                  src={viewingImage} 
                  alt="Full Accreditation Preview" 
                  className="max-h-full max-w-full object-contain brutalist-border rounded-lg bg-white p-2"
                />
              </div>

              {/* Bottom footer bar with options */}
              <div className="bg-[#FAF8F5] px-6 py-4.5 border-t-2 border-slate-900 flex flex-col sm:flex-row justify-between items-center gap-4">
                <span className="text-xs text-slate-500 font-bold">Vous visualisez le diplôme / accréditation numérique certifiée de Roger Assihou.</span>
                <div className="flex gap-3">
                  <a
                    href={viewingImage}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-white border-2 border-slate-900 hover:bg-slate-50 font-black text-xs rounded-lg hover:translate-x-0.5 hover:translate-y-0.5 transition-all cursor-pointer flex items-center gap-1.5"
                  >
                    <span>Plein Écran</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setViewingImage(null)}
                    className="px-4 py-2 bg-slate-950 text-white font-black text-xs rounded-lg hover:bg-slate-800 transition-all cursor-pointer"
                  >
                    Fermer la vue
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
