import { useState, FormEvent } from 'react';
import { Testimonial } from '../types';
import { Star, Heart, Sparkles, Send, Sparkle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const INITIAL_TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    rating: 5,
    quote: '"Roger a aidé notre équipe technique à livrer une fabuleuse interface SaaS de tableau de bord en moins de 2 semaines. Architecture propre, state structuré et excellente documentation !"',
    name: 'Sarah Chen',
    role: 'Chef de Projet @ TechDesign Inc',
    avatarChar: 'S',
    avatarBg: 'bg-rose-200 text-rose-800 border-rose-300',
  },
  {
    id: 'test-2',
    rating: 5,
    quote: '"Le moteur de canevas interactif ultra-fluide développé par Roger a complètement transcendé notre application web. La réactivité est optimale et le design néo-brutaliste plaît énormément."',
    name: 'David Miller',
    role: 'UX Designer @ CreativeLabs',
    avatarChar: 'D',
    avatarBg: 'bg-sky-200 text-sky-800 border-sky-300',
  },
  {
    id: 'test-3',
    rating: 5,
    quote: '"Le meilleur investissement technique que nous ayons fait cette année. Roger a rédigé des contrats TypeScript d’une clarté irréprochable qui simplifient l’évolution de notre code source."',
    name: 'Maria Garcia',
    role: 'CTO @ FinTech Systems',
    avatarChar: 'M',
    avatarBg: 'bg-indigo-200 text-indigo-800 border-indigo-300',
  }
];

export default function StudentStories() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>(INITIAL_TESTIMONIALS);
  const [showAddForm, setShowAddForm] = useState(false);
  
  // Custom reviewer form states
  const [newName, setNewName] = useState('');
  const [newRole, setNewRole] = useState('');
  const [newQuote, setNewQuote] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [isSuccessFeedback, setIsSuccessFeedback] = useState(false);

  const colors = [
    { bg: 'bg-rose-200 text-rose-800 border-rose-300', char: 'R' },
    { bg: 'bg-emerald-200 text-emerald-800 border-emerald-300', char: 'E' },
    { bg: 'bg-amber-100 text-amber-800 border-amber-300', char: 'A' },
    { bg: 'bg-purple-200 text-purple-800 border-purple-300', char: 'P' },
    { bg: 'bg-teal-200 text-teal-800 border-teal-300', char: 'T' }
  ];

  const handleCreateReview = (e: FormEvent) => {
    e.preventDefault();
    if (!newName || !newQuote || !newRole) return;

    // Pick dynamic background preset for avatar
    const randomPreset = colors[Math.floor(Math.random() * colors.length)];
    const capChar = newName.trim().charAt(0).toUpperCase();

    const entry: Testimonial = {
      id: `custom-test-${Date.now()}`,
      name: newName,
      role: newRole,
      quote: `"${newQuote}"`,
      rating: newRating,
      avatarChar: capChar || randomPreset.char,
      avatarBg: randomPreset.bg
    };

    setTestimonials([entry, ...testimonials]);
    setNewName('');
    setNewRole('');
    setNewQuote('');
    setNewRating(5);
    setIsSuccessFeedback(true);
    
    setTimeout(() => {
      setIsSuccessFeedback(false);
      setShowAddForm(false);
    }, 2000);
  };

  return (
    <section className="bg-white py-20 md:py-32 border-t-3 border-slate-900 font-sans" id="student-stories">
      <div className="w-full max-w-7xl mx-auto px-4">
        
        {/* Headings */}
        <div className="flex flex-col items-center text-center gap-4 mb-20 relative">
          <span className="bg-[#DCFCE7] text-emerald-800 font-extrabold px-6 py-2.5 rounded-full border-2 border-slate-900 brutalist-shadow-sm text-sm">
            Recommandations Clients
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-slate-900">
            Ce que disent mes clients et collèges
          </h2>

          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="mt-4 md:mt-2 bg-slate-900 text-white hover:bg-slate-800 hover:text-emerald-400 font-extrabold text-base px-6 py-3 border-2 border-slate-900 rounded-xl shadow-sm neo-transition cursor-pointer"
            id="write-review-toggle-btn"
          >
            {showAddForm ? 'Fermer le formulaire' : 'Laisser une recommandation 💬'}
          </button>
        </div>

        {/* Dynamic Add recommendation form */}
        <AnimatePresence>
          {showAddForm && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden mb-16"
            >
              <div className="max-w-xl mx-auto bg-emerald-50/50 p-6 md:p-10 rounded-2xl border-4 border-dashed border-emerald-500">
                <h3 className="font-extrabold text-slate-900 text-lg mb-6 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-emerald-600 fill-emerald-400 animate-pulse" />
                  <span>Recommander le travail de Roger</span>
                </h3>

                {isSuccessFeedback ? (
                  <div className="p-5 bg-emerald-100 text-emerald-800 font-black rounded-lg border-2 border-emerald-500 text-center text-base animate-pulse">
                    Merci infiniment ! Votre recommandation a été publiée en direct dans la grille ci-dessous.
                  </div>
                ) : (
                  <form onSubmit={handleCreateReview} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[11px] uppercase font-black text-slate-600">Nom complet</label>
                        <input
                          type="text"
                          required
                          value={newName}
                          onChange={(e) => setNewName(e.target.value)}
                          placeholder="ex. Céline Dupont"
                          className="px-4 py-2.5 bg-white brutalist-border rounded-xl text-base font-bold"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[11px] uppercase font-black text-slate-600">Poste / Entreprise</label>
                        <input
                          type="text"
                          required
                          value={newRole}
                          onChange={(e) => setNewRole(e.target.value)}
                          placeholder="ex. Directrice Produit @ Stripe"
                          className="px-4 py-2.5 bg-white brutalist-border rounded-xl text-base font-bold"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-[11px] uppercase font-black text-slate-600">Votre Recommandation</label>
                      <textarea
                        required
                        rows={3}
                        value={newQuote}
                        onChange={(e) => setNewQuote(e.target.value)}
                        placeholder="Précisez la vélocité, la qualité d'exécution des composants modulaires..."
                        className="px-4 py-2.5 bg-white brutalist-border rounded-xl text-base font-bold"
                      />
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="flex flex-col gap-1.55">
                        <label className="text-[11px] uppercase font-black text-slate-600">Évaluation</label>
                        <div className="flex gap-2">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              type="button"
                              onClick={() => setNewRating(star)}
                              className="focus:outline-hidden hover:scale-125 transition-transform"
                            >
                              <Star className={`w-6 h-6 ${star <= newRating ? 'fill-yellow-400 text-yellow-500' : 'text-slate-200'}`} />
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="pt-2 flex justify-end">
                      <button
                        type="submit"
                        className="px-6 py-3 bg-[#DCFCE7] hover:bg-emerald-400 text-slate-900 border-2 border-slate-900 shadow-sm rounded-xl font-extrabold text-base flex items-center gap-2.5 cursor-pointer hover:rotate-1"
                      >
                        <span>Publier mon avis</span>
                        <Send className="w-4 h-4" />
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Testimonials Grid Card layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-6">
          <AnimatePresence>
            {testimonials.map((test) => {
              return (
                <motion.div
                  key={test.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="bg-white brutalist-border rounded-2xl p-8 brutalist-shadow hover:brutalist-shadow-md neo-transition flex flex-col justify-between"
                  id={`student-testimonial-${test.id}`}
                >
                  {/* Stars Group */}
                  <div className="flex items-center gap-1.5 mb-5 text-yellow-500">
                    {Array.from({ length: test.rating }).map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-500" />
                    ))}
                  </div>

                  {/* Quote details */}
                  <p className="text-slate-700 italic font-medium text-base md:text-lg leading-relaxed mb-6">
                    {test.quote}
                  </p>

                  {/* Avatar and Info */}
                  <div className="flex items-center gap-4.5 pt-5 border-t-2 border-slate-100">
                    <div className={`w-12 h-12 rounded-full border-2 border-slate-900 flex items-center justify-center font-black text-lg ${test.avatarBg}`}>
                      {test.avatarChar}
                    </div>

                    <div>
                      <h4 className="font-extrabold text-slate-900 text-base md:text-lg leading-tight">
                        {test.name}
                      </h4>
                      <p className="text-sm font-bold text-slate-400 mt-0.5">
                        {test.role}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Live rating info */}
        <div className="text-center mt-14 text-sm font-extrabold text-slate-500 uppercase tracking-widest flex items-center justify-center gap-2">
          <Heart className="w-5 h-5 text-rose-500 fill-rose-500 animate-pulse shrink-0" />
          <span>Indice de compatibilité technique validé • Évaluation moyenne de 5.0 étoiles</span>
        </div>

      </div>
    </section>
  );
}
