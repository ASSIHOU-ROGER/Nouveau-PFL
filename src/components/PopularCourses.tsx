import { useState, FormEvent } from 'react';
import { Course } from '../types';
import { 
  Code2, 
  Palette, 
  BarChart2, 
  Smartphone, 
  Star, 
  BookOpen, 
  Clock, 
  Users, 
  ArrowRight,
  Search,
  X,
  Flame,
  Globe,
  Github,
  ExternalLink
} from 'lucide-react';
import { FlyText } from './ui/fly-text';
import { motion, AnimatePresence } from 'motion/react';
import { INITIAL_PROJECTS, EXTRA_PROJECTS } from '../data/projectsData';

interface PopularCoursesProps {
  onViewAllProjects?: () => void;
}

export function renderTechIcon(techName: string) {
  const norm = techName.toLowerCase();
  switch (norm) {
    case 'typescript':
    case 'ts':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-slate-800" title="TypeScript">
          <path d="M1.5 1.5h21v21h-21zm10.385 11.832c0-1.872-1.266-2.664-3.528-3.048-1.56-.264-2.136-.576-2.136-1.344 0-.696.576-1.128 1.488-1.128.984 0 1.56.456 1.776 1.224h2.232c-.288-1.992-1.848-2.952-3.984-2.952-2.352 0-3.84 1.272-3.84 3.168 0 1.944 1.2 2.616 3.456 2.976 1.752.288 2.208.696 2.208 1.416 0 .768-.696 1.224-1.776 1.224-1.272 0-1.92-.624-2.184-1.68H1.6c.36 2.184 1.968 3.24 4.344 3.24 2.64 0 4.104-1.32 4.104-3.144zm8.305-6.504h-6.192v2.16h2.016v9.432h2.208V8.988h1.968z" />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-5 h-5 text-slate-800" title="React">
          <ellipse cx="12" cy="12" rx="10" ry="4.5" />
          <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(120 12 12)" />
          <circle cx="12" cy="12" r="2" fill="currentColor" />
        </svg>
      );
    case 'tailwind':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-slate-800" title="Tailwind CSS">
          <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z"/>
        </svg>
      );
    case 'docker':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-slate-800" title="Docker">
          <path d="M13.983 11.078h2.119v-2.13h-2.119zm-2.617 0h2.119v-2.13h-2.119zm-2.618 0h2.119v-2.13H8.748zm-2.618 0h2.119v-2.13H6.13zm2.618-2.618h2.119V6.33h-2.119zm2.618 0h2.119V6.33h-2.119zm-5.236 0h2.119V6.33H6.13zm5.236-2.618h2.119V3.712h-2.119zm11.751 6.132c-.17-.11-.47-.19-.74-.19l-.33.02a4.4 4.4 0 00-3.92-2.58l-.13.01V5.7h-2.119V11.3s-.73.45-.73 1.2c0 .8.66.8 1.14.8h6.21c.64 0 1.1-.3 1.1-.8 0-.41-.12-.66-.48-.942zm-2.822 5.093c.18 3.012-2.3 5.488-5.753 5.488H3.398c-.28 0-.58-.04-.84-.1-.13-.03-.21-.07-.27-.13a.62.62 0 01-.15-.46c.14-1.25.96-2.13 2.15-2.54.43-.15.89-.25 1.34-.31a.58.58 0 00.5-.58v-4.14c0-.3.2-.5.5-.5h13.9c.2 0 .4.1.4.3v.44c.03.3-.23.5-.54.67a10.6 10.6 0 00-3.11 1.772zm0 0"/>
        </svg>
      );
    case 'figma':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-slate-800" title="Figma">
          <path d="M12 12c0-2.21-1.79-4-4-4s-4 1.79-4 4c0 2.21 1.79 4 4 4h4v-4m0-8h-4V4c0 2.21 1.79 4 4 4m0 8h4c2.21 0 4-1.79 4-4s-1.79-4-4-4h-4v8m0 4c0 2.21 1.79 4 4 4s4-1.79 4-4c0-2.21-1.79-4-4-4h-4v4m-8-12c0 2.21 1.79 4 4 4V4c-2.21 0-4 1.79-4 4Z" />
        </svg>
      );
    case 'stripe':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-slate-800" title="Stripe">
          <path d="M13.962 8.785c0-1.03-.84-1.34-1.96-1.34-1.63 0-2.88.55-3.66.97l-.76-2.11c1.07-.5 2.87-.93 4.51-.93 3.61 0 5.96 1.7 5.96 4.96v6.52c0 1.25.21 2.11.49 2.52h-3.11l-.22-.67h-.08c-1.01.67-2.34.82-3.48.82-3.23 0-5.11-1.76-5.11-4.33 0-3.29 2.9-4.52 7.15-4.52V9.1l-.29-.315zm-1.25 2.11c-2.22 0-3.69.48-3.69 1.83 0 .97.8 1.43 1.95 1.43 1.5 0 2.45-.73 2.45-1.92v-1.34h-.71z" />
        </svg>
      );
    case 'nodejs':
    case 'node':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-slate-800" title="Node.js">
          <path d="M12 2L3.5 6.9v9.8L12 21.6l8.5-4.9V6.9L12 2zm-1.5 15.6l-5-2.9v-5.4l5 2.9v5.4zm1.5-7.1l-5-2.9 5-2.9 5 2.9-5 2.9zm5 4.2l-5 2.9v-5.4l5-2.9v5.4z"/>
        </svg>
      );
    case 'mysql':
    case 'sql':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-5 h-5 text-slate-800" title="Database/SQL">
          <ellipse cx="12" cy="5" rx="9" ry="3" />
          <path d="M3 5v6c0 1.66 4 3 9 3s9-1.34 9-3V5" />
          <path d="M3 11v6c0 1.66 4 3 9 3s9-1.34 9-3v-6" />
        </svg>
      );
    case 'express':
      return (
        <span className="font-mono font-black text-[10px] uppercase px-1.5 py-0.5 border-2 border-slate-900 bg-slate-150 text-slate-900 rounded-md leading-none select-none tracking-tight" title="Express">
          ex
        </span>
      );
    case 'vercel':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-slate-800" title="Vercel">
          <path d="M24 22.525H0L12 1.714l12 20.811z" />
        </svg>
      );
    case 'html5':
    case 'html':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-slate-800" title="HTML5">
          <path d="M1.5 0h21l-1.91 21.563L12 24l-8.59-2.437L1.5 0zm10.5 4.125l-6 .188.188 2.125h3.626l-.188 2.125H6.062l.188 2.125h3.626L9.5 14.625l-3.5-1-.062-.813H3.812l.188 2.938 8 2.25 8-2.25.688-7.875H12V4.125zm0 6H17.812l.188-2.125H12V10.125z" />
        </svg>
      );
    case 'css3':
    case 'css':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-slate-800" title="CSS3">
          <path d="M1.5 0h21l-1.91 21.563L12 24l-8.59-2.437L1.5 0zm10.5 4.125v2.125h4.188l-.188 2.125H12v2.125h3.812l-.375 4.25-3.437 1v2.163l5.5-1.563.813-9.5H12V4.125zm0 6H6.188l-.188-2.125H12V10.125z" />
        </svg>
      );
    case 'js':
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-slate-800" title="JavaScript">
          <path d="M3 3h18v18H3V3zm11.751 14.125c.125 1.125 1 1.75 2.125 1.75 1.125 0 1.875-.5 1.875-1.5 0-2.875-3.875-2.25-3.875-5 0-1.125.875-2.25 2.25-2.25 1.125 0 2 .5 2.25 1.625h-1.875c-.125-.625-.5-.875-1-.875-.5 0-.875.25-.875.75 0 2.25 3.875 1.75 3.875 4.875 0 1.75-1.375 2.75-3 2.75-1.875 0-3-.875-3-2.375h1.875zm-6.5-4.5c.125 1.5-.5 2.625-2.25 2.625-.875 0-1.5-.5-1.5-1.375V9.125h1.875v5.25c0 .375.125.625.5.625.375 0 .5-.25.5-.625v-5.25H9.12l-.369 4.5z" />
        </svg>
      );
    case 'git':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-slate-800" title="Git">
          <path d="M23.384 11.41L12.59.616a1.686 1.686 0 0 0-2.378 0L8.627 2.201l3.125 3.127a1.69 1.69 0 0 1 1.052-.008l2.977 2.977a1.693 1.693 0 0 1-.008 1.058l-3.12 3.12a1.69 1.69 0 0 1-1.066.012L8.636 9.51a1.692 1.692 0 0 1-.008-1.052L5.8 5.635a1.686 1.686 0 0 0-1.07-.008L.616 9.743a1.686 1.686 0 0 0 0 2.378l10.794 10.79a1.686 1.686 0 0 0 2.378 0l9.596-9.596a1.682 1.682 0 0 0 0-2.278l-.001-.607z"/>
        </svg>
      );
    default:
      return (
        <span className="text-[10px] font-black uppercase px-1.5 py-0.5 border border-slate-300 rounded leading-none text-slate-700">
          {techName}
        </span>
      );
  }
}

const difficultyLabels: Record<string, string> = {
  'Beginner': 'Débutant',
  'Intermediate': 'Intermédiaire',
  'Advanced': 'Avancé'
};

export default function PopularCourses({ onViewAllProjects }: PopularCoursesProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | 'web' | 'design' | 'data' | 'mobile' | 'marketing'>('all');
  const [courses, setCourses] = useState<Course[]>(INITIAL_PROJECTS);
  const [isExtraRevealed, setIsExtraRevealed] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Simulated dynamic demo interactive deployment feedback
  const [isEnrolling, setIsEnrolling] = useState(false);
  const [enrollSuccessMessage, setEnrollSuccessMessage] = useState('');

  const categories = [
    { value: 'all', label: 'Tous les Projets' },
    { value: 'web', label: 'Applications Web' },
    { value: 'design', label: 'Moteurs UI/UX' },
    { value: 'data', label: 'Fintech / D3.js' },
    { value: 'mobile', label: 'Applications Mobiles' },
    { value: 'marketing', label: 'Plateformes SaaS' },
  ];

  const handleViewAll = () => {
    if (isExtraRevealed) {
      setCourses(INITIAL_PROJECTS);
      setIsExtraRevealed(false);
    } else {
      setCourses([...INITIAL_PROJECTS, ...EXTRA_PROJECTS]);
      setIsExtraRevealed(true);
    }
  };

  const handleEnrollSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsEnrolling(true);
    setTimeout(() => {
      setIsEnrolling(false);
      setEnrollSuccessMessage('Identifiants d’accès générés avec succès ! Copiez-les ou vérifiez la console pour récupérer votre token de dépôt sécurisé.');
      setTimeout(() => {
        setEnrollSuccessMessage('');
        setSelectedCourse(null);
      }, 3500);
    }, 1500);
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'web': return <Code2 className="w-6 h-6 text-rose-600" />;
      case 'design': return <Palette className="w-6 h-6 text-sky-600" />;
      case 'data': return <BarChart2 className="w-6 h-6 text-indigo-600" />;
      case 'mobile': return <Smartphone className="w-6 h-6 text-emerald-600" />;
      default: return <Globe className="w-6 h-6 text-amber-600" />;
    }
  };

  const filteredCourses = courses.filter((course) => {
    const matchesCategory = activeCategory === 'all' || course.category === activeCategory;
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          course.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          course.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section className="bg-white py-20 md:py-32 border-y-3 border-slate-900 transition-all font-sans" id="popular-courses">
      <div className="w-full max-w-7xl mx-auto px-4">
        
        {/* Headings */}
        <div className="flex flex-col items-center text-center gap-4 mb-16">
          {/* Badge */}
          <span className="bg-[#D6E6F2] text-slate-800 font-extrabold px-6 py-2.5 rounded-full border-2 border-slate-900 brutalist-shadow-sm text-sm md:text-base">
            Portfolio Interactif
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white tracking-tight uppercase">
            <FlyText windStrength={300} windAngle={90} scatter={40} gustiness={0.5}>
              Découvrez mes Projets Phares
            </FlyText>
          </h2>
        </div>

        {/* Searching & Filtering Container */}
        <div className="flex flex-col lg:flex-row gap-5 items-center justify-between mb-12 pb-8 border-b-3 border-dashed border-slate-300">
          
          {/* Quick Categories */}
          <div className="flex flex-wrap items-center gap-2.5 w-full lg:w-auto overflow-x-auto pb-2 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setActiveCategory(cat.value as any)}
                className={`px-5 py-2.5 rounded-xl font-extrabold text-base border-2 border-slate-900 transition-all neo-transition cursor-pointer whitespace-nowrap hover:scale-105 active:scale-95 ${
                  activeCategory === cat.value
                    ? 'bg-slate-900 text-white brutalist-shadow-sm'
                    : 'bg-white text-slate-700 hover:bg-slate-50'
                }`}
                id={`category-btn-${cat.value}`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Clean Search Input */}
          <div className="relative w-full lg:w-96">
            <input
              type="text"
              placeholder="Rechercher une techno, mot-clé..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-5 py-3 pl-12 brutalist-border rounded-xl text-base font-extrabold text-slate-800 focus:outline-hidden focus:ring-3 focus:ring-emerald-500 bg-slate-50 focus:bg-white transition-all"
              id="courses-search-input"
            />
            <Search className="w-5 h-5 text-slate-600 absolute left-4.5 top-4" />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-3.5 text-slate-500 hover:text-slate-900"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>

        {/* Empty Search case */}
        {filteredCourses.length === 0 && (
          <div className="w-full text-center py-16 px-4 brutalist-border rounded-2xl bg-slate-50">
            <p className="text-xl font-black text-slate-700">Aucun projet ne correspond à "{searchQuery}"</p>
            <p className="text-slate-500 text-base mt-2">Essayez d'utiliser des termes plus génériques ou rebranchez un filtre.</p>
            <button
              onClick={() => { setSearchQuery(''); setActiveCategory('all'); }}
              className="mt-6 px-6 py-3 bg-emerald-500 text-slate-900 border-2 border-slate-900 shadow-sm rounded-xl font-extrabold text-sm"
            >
              Réinitialiser les filtres
            </button>
          </div>
        )}

        {/* Course Cards Grid - Adapted for Projects */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          <AnimatePresence>
            {filteredCourses.map((course) => {
              return (
                <motion.div
                  key={course.id}
                  layoutId={`course-card-${course.id}`}
                  initial={{ opacity: 0, scale: 0.95, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: -20 }}
                  transition={{ duration: 0.4 }}
                  whileHover={{ y: -8, scale: 1.02, rotate: 0.5 }}
                  onClick={() => setSelectedCourse(course)}
                  className="bg-white brutalist-border rounded-2xl p-7 brutalist-shadow hover:brutalist-shadow-lg neo-transition cursor-pointer flex flex-col md:flex-row gap-6 relative group"
                  id={`course-item-${course.id}`}
                >
                  {/* Course Icon Box - Styled as in image reference */}
                  <div className={`w-18 h-18 shrink-0 rounded-2xl border-2 border-slate-900 flex items-center justify-center shadow-xs transform group-hover:rotate-6 transition-transform ${course.imageBg}`}>
                    {getCategoryIcon(course.category)}
                  </div>

                  {/* Course core meta & content */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      {/* Top row with Rating Badge */}
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-sm font-black text-slate-500 max-w-[160px] truncate">
                          {course.author}
                        </span>
                        
                        {/* Rating Label */}
                        <div className="px-3 py-1 rounded-full bg-[#DCFCE7] text-emerald-800 border-2 border-emerald-600 font-extrabold text-xs flex items-center gap-1.5 transform hover:scale-105 duration-100">
                          <Star className="w-3.5 h-3.5 fill-emerald-800 text-emerald-800" />
                          <span>Qualité Pro</span>
                        </div>
                      </div>

                      <h3 className="text-xl md:text-2xl font-black text-slate-900 group-hover:text-emerald-600 transition-colors duration-200 mt-2 lines-clamp-1">
                        {course.title}
                      </h3>

                      {/* Tech icons like in user's image */}
                      {course.techs && course.techs.length > 0 && (
                        <div className="flex flex-wrap gap-2.5 mt-2.5 text-slate-700">
                          {course.techs.map((tech) => (
                            <span 
                              key={tech} 
                              className="inline-flex items-center justify-center p-1.5 bg-slate-50 border border-slate-300 rounded-lg hover:border-slate-800 transition-colors duration-150"
                              title={tech.toUpperCase()}
                            >
                              {renderTechIcon(tech)}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Course Quick stats - matched footer meta in card */}
                    <div className="flex flex-wrap items-center gap-4 text-sm font-bold text-slate-500 border-t-2 border-slate-100 pt-4 mt-5">
                      <span className="flex items-center gap-2 whitespace-nowrap">
                        <BookOpen className="w-4 h-4 text-emerald-600" />
                        {course.lessons} Composants
                      </span>
                      <span className="flex items-center gap-2 whitespace-nowrap">
                        <Clock className="w-4 h-4 text-pink-600" />
                        {course.duration}
                      </span>
                      <span className="flex items-center gap-2 whitespace-nowrap">
                        <Users className="w-4 h-4 text-purple-600" />
                        {course.students}
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* View All Button */}
        <div className="flex justify-center pt-8 sm:pt-12">
          <button
            onClick={() => onViewAllProjects && onViewAllProjects()}
            className="group relative flex items-center justify-center gap-3 bg-slate-900 text-white font-black px-8 py-4 sm:px-12 sm:py-5 rounded-2xl brutalist-border brutalist-shadow hover:brutalist-shadow-md hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0 active:translate-y-0 active:brutalist-shadow transition-all w-full sm:w-auto hover:scale-105 duration-150"
            id="view-all-courses-btn"
          >
            <span>Voir tous les Projets</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Scroll-triggered "Envie d'en voir plus ?" banner sliding in from the right */}
        <div className="mt-20 overflow-hidden py-4">
          <motion.div
            initial={{ opacity: 0, x: 150 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ type: "spring", stiffness: 60, damping: 14 }}
            className="bg-slate-900 text-white rounded-[2rem] border-3 border-slate-900 p-8 md:p-14 brutalist-shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-10 relative overflow-hidden group"
          >
            {/* Decentered vector-like grid pattern in background for brutalist aesthetic */}
            <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

            <div className="space-y-4 max-w-2xl z-10">
              <div className="flex items-center gap-2 text-rose-400 font-mono text-xs uppercase tracking-[0.2em] font-extrabold">
                <span className="w-2 h-2 bg-rose-400 rounded-full animate-pulse" />
                EXPLORE MORE EXPERIMENTS
              </div>
              <h3 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-white leading-tight">
                Envie d'en voir plus ?
              </h3>
              <p className="text-slate-300 font-bold text-base md:text-lg max-w-xl">
                Découvrez des dizaines de dépôts interactifs, d'expérimentations open-source et d'architectures complètes hébergées sur mon GitHub officiel.
              </p>
            </div>

            <div className="shrink-0 z-10">
              <a
                href="https://github.com/ASSIHOU-ROGER"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-[#C2FF18] text-slate-950 font-black text-lg md:text-xl px-8 py-4.5 rounded-full border-3 border-slate-950 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:-translate-x-1 hover:-translate-y-1 active:translate-x-0 active:translate-y-0 active:shadow-none transition-all duration-150 cursor-pointer group-hover:scale-105"
              >
                <Github className="w-6 h-6" strokeWidth={2.5} />
                <span>GitHub</span>
                <ExternalLink className="w-5 h-5 ml-1 text-slate-800" strokeWidth={2.5} />
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Project Detail / Architecture Modal */}
      <AnimatePresence>
        {selectedCourse && (
          <div 
            onClick={() => setSelectedCourse(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-slate-900/75 backdrop-blur-md cursor-zoom-out"
          >
            <motion.div
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              className="bg-white brutalist-border rounded-2xl w-full max-w-2xl overflow-hidden brutalist-shadow-lg max-h-[85vh] sm:max-h-[90vh] flex flex-col cursor-default relative"
            >
              {/* Modal Top Ribbon Header */}
              <div className="bg-emerald-500 text-slate-900 px-6 py-4.5 border-b-3 border-slate-900 flex justify-between items-center shrink-0">
                <div className="flex items-center gap-2.5">
                  <Flame className="w-5 h-5 fill-slate-900 animate-bounce" />
                  <span className="font-extrabold uppercase text-sm tracking-widest text-slate-900">Spécifications & Architecture Système</span>
                </div>
                <button
                  onClick={() => setSelectedCourse(null)}
                  className="bg-rose-500 text-slate-950 font-black border-2 border-slate-900 hover:bg-rose-400 rounded-xl px-3.5 py-1.5 flex items-center gap-1.5 hover:scale-105 active:translate-y-0.5 shadow-sm transition-all cursor-pointer transform hover:-rotate-3"
                  id="close-modal-btn"
                  title="Fermer"
                >
                  <span className="text-xs uppercase font-extrabold tracking-widest hidden sm:inline">Fermer</span>
                  <X className="w-5 h-5" strokeWidth={3} />
                </button>
              </div>

              {/* Scrollable body */}
              <div className="p-6 md:p-8 overflow-y-auto space-y-6 flex-1">
                {/* Header Information */}
                <div className="flex gap-4 items-start">
                  <div className={`w-16 h-16 rounded-xl border-2 border-slate-900 flex items-center justify-center shadow-sm ${selectedCourse.imageBg}`}>
                    {getCategoryIcon(selectedCourse.category)}
                  </div>
                  <div>
                    <span className="text-xs font-extrabold text-white bg-slate-800 px-3.5 py-1 rounded-full border border-slate-900 uppercase tracking-widest">Niveau {difficultyLabels[selectedCourse.difficulty] || selectedCourse.difficulty}</span>
                    <h3 className="text-2xl md:text-3xl font-black text-slate-900 mt-2.5">{selectedCourse.title}</h3>
                    <p className="text-base text-slate-500 font-extrabold">{selectedCourse.author}</p>

                    {/* Tech icons like in user's image */}
                    {selectedCourse.techs && selectedCourse.techs.length > 0 && (
                      <div className="flex flex-wrap gap-2.5 mt-3 text-slate-800">
                        {selectedCourse.techs.map((tech) => (
                          <span 
                            key={tech} 
                            className="inline-flex items-center justify-center p-1.5 bg-slate-50 border-2 border-slate-900 rounded-lg shadow-xs"
                            title={tech.toUpperCase()}
                          >
                            {renderTechIcon(tech)}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Description */}
                <div>
                  <h4 className="font-black text-slate-800 mb-2 uppercase tracking-wider text-xs">Résumé Technique</h4>
                  <p className="text-base md:text-lg text-slate-600 leading-relaxed font-bold bg-slate-50 p-5 border-2 border-slate-200 rounded-xl">
                    {selectedCourse.description}
                  </p>
                </div>

                {/* Deployment Links & Repos instead of Sandbox registration form */}
                <div className="flex flex-col sm:flex-row gap-4">
                  {selectedCourse.siteUrl && selectedCourse.siteUrl !== '#' ? (
                    <a
                      href={selectedCourse.siteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 bg-emerald-500 hover:bg-emerald-400 text-slate-900 font-extrabold py-3.5 px-6 rounded-xl border-2 border-slate-900 brutalist-shadow-sm hover:brutalist-shadow active:translate-y-0.5 neo-transition flex items-center justify-center gap-3 text-base text-center cursor-pointer"
                    >
                      <Globe className="w-5 h-5" />
                      <span>Voir le site</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  ) : (
                    <button
                      disabled
                      className="flex-1 bg-slate-100 text-slate-400 font-extrabold py-3.5 px-6 rounded-xl border-2 border-slate-300 flex items-center justify-center gap-3 text-base text-center cursor-not-allowed"
                    >
                      <Globe className="w-5 h-5" />
                      <span>Site de démo locale</span>
                    </button>
                  )}

                  {selectedCourse.githubUrl && selectedCourse.githubUrl !== '#' ? (
                    <a
                      href={selectedCourse.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 bg-[#D6E6F2] hover:bg-[#C2D7EA] text-slate-900 font-extrabold py-3.5 px-6 rounded-xl border-2 border-slate-900 brutalist-shadow-sm hover:brutalist-shadow active:translate-y-0.5 neo-transition flex items-center justify-center gap-3 text-base text-center cursor-pointer"
                    >
                      <Github className="w-5 h-5" />
                      <span>Voir le dépôt GitHub</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  ) : (
                    <button
                      disabled
                      className="flex-1 bg-slate-100 text-slate-400 font-extrabold py-3.5 px-6 rounded-xl border-2 border-slate-300 flex items-center justify-center gap-3 text-base text-center cursor-not-allowed"
                    >
                      <Github className="w-5 h-5" />
                      <span>Dépôt privé</span>
                    </button>
                  )}
                </div>

                {/* Interactive Site Preview Mock Browser Frame */}
                {selectedCourse.siteUrl && selectedCourse.siteUrl !== '#' && (
                  <div className="border-3 border-slate-900 rounded-2xl overflow-hidden bg-slate-950 brutalist-shadow-sm space-y-0">
                    {/* Browser Address Bar Header */}
                    <div className="bg-slate-800 px-4 py-2.5 flex items-center gap-3 border-b-2 border-slate-900">
                      {/* Three traffic light action dots */}
                      <div className="flex gap-1.5 shrink-0 select-none">
                        <span className="w-3 h-3 rounded-full bg-rose-500 border border-slate-950 inline-block" />
                        <span className="w-3 h-3 rounded-full bg-yellow-500 border border-slate-950 inline-block" />
                        <span className="w-3 h-3 rounded-full bg-emerald-500 border border-slate-950 inline-block" />
                      </div>
                      {/* Mock URL Bar Box */}
                      <div className="grow bg-slate-900 px-3.5 py-1.5 rounded-lg border border-slate-700 flex items-center justify-between text-slate-400 font-mono text-[11px] select-all overflow-hidden truncate">
                        <span className="flex items-center gap-2 truncate">
                          <Globe className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span className="truncate text-slate-300">{selectedCourse.siteUrl}</span>
                        </span>
                        <span className="text-[10px] text-emerald-400 font-extrabold bg-[#065F46]/30 border border-emerald-800/60 rounded px-1.5 shrink-0 select-none">LIVE</span>
                      </div>
                    </div>
                    {/* Browser Iframe Body Stage */}
                    <div className="relative aspect-video w-full bg-white">
                      <iframe
                        src={selectedCourse.siteUrl}
                        title={`Aperçu interactif de ${selectedCourse.title}`}
                        referrerPolicy="no-referrer"
                        className="absolute inset-0 w-full h-full border-0 bg-white"
                        sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                      />
                    </div>
                  </div>
                )}

                {/* Stats */}
                <div className="grid grid-cols-3 gap-3 text-center py-4 bg-indigo-50 border-2 border-slate-900 rounded-xl shadow-xs animate-pulse">
                  <div>
                    <span className="block text-xl md:text-2xl font-black text-slate-900">{selectedCourse.lessons}</span>
                    <span className="text-[10px] md:text-xs font-bold text-indigo-700 uppercase">Fichiers Modulaires</span>
                  </div>
                  <div>
                    <span className="block text-xl md:text-2xl font-black text-slate-900">{selectedCourse.duration}</span>
                    <span className="text-[10px] md:text-xs font-bold text-indigo-700 uppercase">Durée de Build</span>
                  </div>
                  <div>
                    <span className="block text-xl md:text-2xl font-black text-slate-900">{selectedCourse.students}</span>
                    <span className="text-[10px] md:text-xs font-bold text-indigo-700 uppercase">Audience Live</span>
                  </div>
                </div>

                {/* Milestones / System layout */}
                <div>
                  <h4 className="font-black text-slate-800 mb-3.5 uppercase tracking-wider text-xs">Jalons Structurels Clés</h4>
                  <div className="space-y-2.5">
                    {selectedCourse.syllabus.map((topic, idx) => (
                      <div key={idx} className="flex gap-4.5 py-3 px-4 bg-white border border-slate-200 rounded-xl text-sm md:text-base text-slate-700 font-bold items-center hover:bg-slate-50/50 transition-colors">
                        <div className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-800 font-black text-xs flex items-center justify-center shrink-0 border border-emerald-300">
                          {idx + 1}
                        </div>
                        <span>{topic}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
