import { useState, FormEvent } from 'react';
import { Mail, Phone, MapPin, Send, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function CtaBanner() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!firstName || !lastName || !subject || !message) return;
    
    setIsSending(true);
    // Simulate real API request
    setTimeout(() => {
      setIsSending(false);
      setSubmitted(true);
      setFirstName('');
      setLastName('');
      setSubject('');
      setMessage('');
      
      // Auto reset success message after 5 seconds
      setTimeout(() => {
        setSubmitted(false);
      }, 6000);
    }, 1500);
  };

  return (
    <section 
      className="bg-[#FCF9F4] text-slate-900 dark:bg-[#0b0f19] dark:text-white py-24 md:py-32 border-t-3 border-slate-900 relative font-sans overflow-hidden" 
      id="cta-banner"
    >
      {/* Abstract premium glows and circuitry lines reminiscent of the reference design */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-500/25 dark:via-cyan-500/45 to-transparent animate-pulse" />
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-cyan-550/5 dark:bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-emerald-550/5 dark:bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Cybernetic accent line */}
      <div className="absolute left-8 top-12 bottom-12 w-[1px] bg-slate-350 dark:bg-slate-800/60 hidden xl:block" />
      <div className="absolute right-8 top-12 bottom-12 w-[1px] bg-slate-350 dark:bg-slate-800/60 hidden xl:block" />

      <div className="w-full max-w-6xl mx-auto px-4 relative z-10">
        
        {/* Large background watermarked text "CONTACT" behind elements - subtle and styling similar to image */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden h-full">
          <span className="text-[120px] md:text-[220px] font-black text-slate-900/4 dark:text-slate-100/4 tracking-[0.15em] leading-none select-none max-w-full truncate">
            CONTACT
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Contact Information (Informations de contact) */}
          <div className="lg:col-span-5 space-y-8 lg:pr-4">
            
            {/* Interactive Badge */}
            <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/35 dark:border-emerald-400/35 px-4.5 py-1.5 rounded-full">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500 dark:bg-emerald-400"></span>
              </span>
              <span className="text-xs font-black uppercase tracking-widest text-[#047857] dark:text-emerald-400">
                Contact
              </span>
            </div>

            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-black tracking-tight leading-tight bg-gradient-to-r from-slate-950 to-slate-700 dark:from-white dark:via-slate-100 dark:to-slate-300 bg-clip-text text-transparent">
                Get in touch
              </h2>
              <p className="text-slate-650 dark:text-slate-400 font-bold text-base md:text-lg leading-relaxed max-w-md">
                Pour toute demande d'information ou de collaboration, contactez-moi :
              </p>
            </div>

            {/* List of Contact Cards */}
            <div className="space-y-4.5 pt-4">
              
              {/* Address Card */}
              <a 
                href="https://maps.google.com/?q=Calavi-Zogbadjè+Calavie" 
                target="_blank" 
                rel="noreferrer"
                className="group flex items-center justify-between p-4.5 bg-white dark:bg-slate-900/50 hover:bg-slate-50 dark:hover:bg-slate-900 border-2 border-slate-900 dark:border-slate-800 hover:border-emerald-500 dark:hover:border-emerald-500/50 rounded-xl transition-all duration-300 shadow-sm hover:shadow-md"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-slate-100 dark:bg-slate-800 group-hover:bg-emerald-500/10 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 rounded-lg border border-slate-200 dark:border-slate-700/60 transition-colors">
                    <MapPin className="w-5.5 h-5.5 text-slate-700 dark:text-slate-300 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors" />
                  </div>
                  <div>
                    <span className="block text-[11px] font-black tracking-widest text-slate-400 dark:text-[#94a3b8] uppercase">Adresse</span>
                    <span className="block text-[15px] font-bold text-slate-900 dark:text-white mt-0.5">Calavi-Zogbadjè Calavie</span>
                  </div>
                </div>
                <ArrowUpRight className="w-5 h-5 text-slate-450 dark:text-slate-500 group-hover:text-slate-900 dark:group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>

              {/* Phone Card */}
              <a 
                href="tel:2290144466240" 
                className="group flex items-center justify-between p-4.5 bg-white dark:bg-slate-900/50 hover:bg-slate-50 dark:hover:bg-slate-900 border-2 border-slate-900 dark:border-slate-800 hover:border-emerald-505 dark:hover:border-emerald-505/50 rounded-xl transition-all duration-300 shadow-sm hover:shadow-md"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-slate-100 dark:bg-slate-800 group-hover:bg-emerald-500/10 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 rounded-lg border border-slate-200 dark:border-slate-700/60 transition-colors">
                    <Phone className="w-5.5 h-5.5 text-slate-700 dark:text-slate-300 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors" />
                  </div>
                  <div>
                    <span className="block text-[11px] font-black tracking-widest text-slate-400 dark:text-[#94a3b8] uppercase">Téléphone</span>
                    <span className="block text-[15px] font-bold text-slate-900 dark:text-white mt-0.5">+229 01 44 46 62 40</span>
                  </div>
                </div>
                <ArrowUpRight className="w-5 h-5 text-slate-450 dark:text-slate-500 group-hover:text-slate-900 dark:group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>

              {/* Email Card */}
              <a 
                href="mailto:assihoumerveille@gmail.com" 
                className="group flex items-center justify-between p-4.5 bg-white dark:bg-slate-900/50 hover:bg-slate-50 dark:hover:bg-slate-900 border-2 border-slate-900 dark:border-slate-800 hover:border-emerald-500 dark:hover:border-emerald-500/50 rounded-xl transition-all duration-300 shadow-sm hover:shadow-md"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-slate-100 dark:bg-slate-800 group-hover:bg-emerald-500/10 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 rounded-lg border border-slate-200 dark:border-slate-700/60 transition-colors">
                    <Mail className="w-5.5 h-5.5 text-slate-700 dark:text-slate-300 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors" />
                  </div>
                  <div>
                    <span className="block text-[11px] font-black tracking-widest text-slate-400 dark:text-[#94a3b8] uppercase">Adresse email</span>
                    <span className="block text-[15px] font-bold text-slate-900 dark:text-white mt-0.5 shrink-0 break-all">assihoumerveille@gmail.com</span>
                  </div>
                </div>
                <ArrowUpRight className="w-5 h-5 text-slate-450 dark:text-slate-500 group-hover:text-slate-900 dark:group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>

            </div>

          </div>

          {/* Right Column: Interactive Form Card */}
          <div className="lg:col-span-7">
            <div className="bg-white dark:bg-[#111625]/80 backdrop-blur-md border-3 border-slate-900 dark:border-slate-800 rounded-2xl p-6.5 sm:p-9 shadow-xl dark:shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-[#059669] dark:bg-gradient-to-r dark:from-emerald-500 dark:to-cyan-500" />
              
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="py-12 text-center space-y-4"
                  >
                    <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-500/20 border border-emerald-400 dark:border-emerald-500/40 text-[#059669] dark:text-emerald-400 rounded-full flex items-center justify-center mx-auto animate-bounce">
                      <CheckCircle2 className="w-9 h-9" />
                    </div>
                    <h3 className="text-2xl font-black text-slate-900 dark:text-white">Message envoyé avec succès !</h3>
                    <p className="text-slate-600 dark:text-slate-400 font-semibold max-w-md mx-auto text-sm md:text-base leading-relaxed">
                      Merci pour votre message. Je prendrai connaissance de vos informations très rapidement afin de concevoir notre plan de route d’intégration.
                    </p>
                    <button 
                      onClick={() => setSubmitted(false)}
                      className="mt-4 text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 dark:hover:text-emerald-300 font-black text-sm underline cursor-pointer"
                    >
                      Envoyer un autre message
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5.5">
                    
                    {/* Firstname & Lastname combined */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-2">
                        <label className="block text-xs font-black tracking-wider uppercase text-slate-700 dark:text-slate-300">
                          Prénom
                        </label>
                        <input
                          type="text"
                          required
                          value={firstName}
                          onChange={(e) => setFirstName(e.target.value)}
                          placeholder="Votre prénom"
                          className="w-full px-4.5 py-3.5 bg-slate-50 dark:bg-[#171c2c]/90 border-2 border-slate-900 dark:border-slate-850 hover:border-slate-700 focus:border-emerald-500 dark:focus:border-emerald-500 focus:outline-hidden text-slate-900 dark:text-white font-bold placeholder-slate-400 dark:placeholder-slate-600 rounded-xl transition-colors shrink-0"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="block text-xs font-black tracking-wider uppercase text-slate-700 dark:text-slate-300">
                          Nom
                        </label>
                        <input
                          type="text"
                          required
                          value={lastName}
                          onChange={(e) => setLastName(e.target.value)}
                          placeholder="Votre nom de famille"
                          className="w-full px-4.5 py-3.5 bg-slate-50 dark:bg-[#171c2c]/90 border-2 border-slate-900 dark:border-slate-850 hover:border-slate-700 focus:border-emerald-500 dark:focus:border-emerald-500 focus:outline-hidden text-slate-900 dark:text-white font-bold placeholder-slate-400 dark:placeholder-slate-600 rounded-xl transition-colors shrink-0"
                        />
                      </div>
                    </div>

                    {/* Subject field */}
                    <div className="space-y-2">
                      <label className="block text-xs font-black tracking-wider uppercase text-slate-700 dark:text-slate-300">
                        Sujet
                      </label>
                      <input
                        type="text"
                        required
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder="Quel est l'objet de votre contact ?"
                        className="w-full px-4.5 py-3.5 bg-slate-50 dark:bg-[#171c2c]/90 border-2 border-slate-900 dark:border-slate-850 hover:border-slate-700 focus:border-emerald-500 dark:focus:border-emerald-500 focus:outline-hidden text-slate-900 dark:text-white font-bold placeholder-slate-400 dark:placeholder-slate-600 rounded-xl transition-colors shrink-0"
                      />
                    </div>

                    {/* Message Area */}
                    <div className="space-y-2">
                      <label className="block text-xs font-black tracking-wider uppercase text-slate-700 dark:text-slate-300">
                        Votre message
                      </label>
                      <textarea
                        required
                        rows={5}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Décrivez votre idée de projet, vos besoins, ou vos questions ici..."
                        className="w-full px-4.5 py-3.5 bg-slate-50 dark:bg-[#171c2c]/90 border-2 border-slate-900 dark:border-slate-850 hover:border-slate-700 focus:border-emerald-500 dark:focus:border-emerald-500 focus:outline-hidden text-slate-900 dark:text-white font-bold placeholder-slate-400 dark:placeholder-slate-600 rounded-xl transition-colors resize-none"
                      />
                    </div>

                    {/* Action button styled heavy & elegant */}
                    <button
                      type="submit"
                      disabled={isSending}
                      className="w-full bg-slate-900 hover:bg-slate-850 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-[#0b0f19] disabled:opacity-55 font-black text-center py-4 rounded-xl flex items-center justify-center gap-2.5 transition-all duration-150 shadow-[4px_4px_0px_0px_rgba(16,185,129,1)] dark:shadow-none hover:shadow-none dark:hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] disabled:pointer-events-none cursor-pointer"
                      id="contact-submit-btn"
                    >
                      {isSending ? (
                        <div className="flex items-center gap-2">
                          <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                          <span>Envoi en cours...</span>
                        </div>
                      ) : (
                        <>
                          <Send className="w-4.5 h-4.5 fill-current" />
                          <span>Envoyer le message</span>
                        </>
                      )}
                    </button>

                  </form>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
