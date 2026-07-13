import { Course } from '../types';

export const INITIAL_PROJECTS: Course[] = [
  {
    id: 'proj-2',
    title: 'Gaming Hub W-Rlord',
    author: 'Communauté E-Sports',
    rating: 4.8,
    lessons: 18,
    duration: '3 sem.',
    students: '100 hardcore gamers',
    category: 'design',
    iconColor: 'bg-indigo-100 text-indigo-600',
    imageBg: 'bg-indigo-200',
    description: "Développement d'un site pour une communauté gaming, avec un design dynamique, responsive et orienté expérience utilisateur.",
    difficulty: 'Advanced',
    siteUrl: 'https://w-rlord.vercel.app/',
    githubUrl: 'https://github.com/Roger-Dev/w-rlord',
    syllabus: [
      'Mise en page immersive et sombre adaptée à l’ambiance gaming',
      'Flux d’actualités de la guilde et des tournois en temps réel',
      'Optimisation des assets graphiques pour un chargement instantané',
      'Navigation réactive optimisée pour l’interaction mobile et tactile',
      'Formulaires d’inscription des membres avec validation robuste'
    ],
    techs: ['react', 'tailwind', 'figma', 'vercel']
  },
  {
    id: 'proj-3',
    title: 'Showcase Moderne M-Gane',
    author: 'Expérience Inclusive',
    rating: 4.9,
    lessons: 11,
    duration: '1.5-sem.',
    students: '1K visiteurs',
    category: 'web',
    iconColor: 'bg-emerald-100 text-emerald-600',
    imageBg: 'bg-emerald-200',
    description: "Conception et développement d'un site web moderne combinant esthétique, performance et accessibilité afin d'offrir une expérience utilisateur optimal.",
    difficulty: 'Advanced',
    siteUrl: 'https://m-gane.vercel.app/',
    githubUrl: 'https://github.com/Roger-Dev/m-gane',
    syllabus: [
      'Recherche et design d’une colorimétrie fluide et à contraste élevé',
      'Mise aux normes d’accessibilité WCAG pour l’inclusivité web',
      'Optimisation SEO et balisage sémantique structuré',
      'Layout fluide reposant sur CSS Grid et Flexbox dynamiques',
      'Mesures de performance exceptionnelles sur Lighthouse (Score de 105)'
    ],
    techs: ['html5', 'css3', 'js', 'figma', 'vercel']
  },
  {
    id: 'proj-ifri-covoiturage',
    title: 'Covoiturage Étudiants IFRI',
    author: 'Projet Universitaire PIL1',
    rating: 5.0,
    lessons: 24,
    duration: '4 sem.',
    students: '300+ étudiants',
    category: 'web',
    iconColor: 'bg-emerald-100 text-emerald-800',
    imageBg: 'bg-emerald-200',
    description: 'Une application complète de covoiturage conçue spécifiquement pour simplifier et sécuriser la mobilité quotidienne des étudiants de l’IFRI, réduisant les coûts de déplacement et renforçant la cohésion étudiante.',
    difficulty: 'Advanced',
    siteUrl: '#',
    githubUrl: 'https://github.com/ASSIHOU-ROGER/PIL1_2425_17',
    syllabus: [
      'Modélisation de trajets et planification dynamique de trajets',
      'Système d’appairage intelligent conducteur-passager en temps réel',
      'Calcul transparent du partage de frais d’essence',
      'Tableau de bord de gestion des profils étudiants validés de l’IFRI',
      'Base de données relationnelle sécurisée pour le suivi des réservations'
    ],
    techs: ['typescript', 'react', 'tailwind', 'nodejs', 'mysql', 'git']
  },
  {
    id: 'proj-1',
    title: 'Abonnements Premium',
    author: 'Platform SaaS Pro',
    rating: 4.9,
    lessons: 14,
    duration: '2 sem.',
    students: '200 utilisateurs',
    category: 'web',
    iconColor: 'bg-rose-100 text-rose-600',
    imageBg: 'bg-rose-200',
    description: "Développement d'une plateforme web permettant aux utilisateurs d'acheter et d'activer facilement des abonnements premium à des services numériques populaires.",
    difficulty: 'Advanced',
    siteUrl: 'https://abonnements-pro.vercel.app/',
    githubUrl: 'https://github.com/Roger-Dev/abonnements-pro',
    syllabus: [
      'Conception de l’entonnoir d’achat fluide et sécurisé',
      'Intégration et synchronisation des services d’abonnement',
      'Tableau de bord utilisateur pour l’activation simplifiée',
      'Architecture optimisée au pixel-près et ultra responsive',
      'Mise en cache intelligente du catalogue de produits'
    ],
    techs: ['typescript', 'react', 'tailwind', 'stripe', 'vercel']
  }
];

export const EXTRA_PROJECTS: Course[] = [
  {
    id: 'extra-1',
    title: 'Terminal de Marketing Microservices',
    author: 'Moteur de Campagne',
    rating: 4.6,
    lessons: 15,
    duration: '1 sem.',
    students: '500 emails/m',
    category: 'marketing',
    iconColor: 'bg-amber-100 text-amber-600',
    imageBg: 'bg-amber-200',
    description: 'Un terminal marketing automatisé configuré pour diffuser des newsletters, compiler des statistiques de conversion, tracer les logs de prospects et générer des directives SEO dynamiquement.',
    difficulty: 'Intermediate',
    siteUrl: '#',
    githubUrl: 'https://github.com/Roger-Dev/marketing-terminal-microservices',
    syllabus: [
      'Formulation de templates d’emails transactionnels en HTML pur',
      'Création d’un buffer d’envoi de mails SMTP haut débit robuste',
      'Suivi complet des clics, ouvertures et taux de rebond',
      'Gestion dynamique des listes d’abonnés avec désinscription automatique',
      'Optimisation poussée des métadonnées SEO pour un meilleur classement'
    ],
    techs: ['nodejs', 'express', 'docker', 'mysql', 'git']
  },
  {
    id: 'extra-2',
    title: 'Catalogue de Composants Brutalistes',
    author: 'Communauté Open Source',
    rating: 4.9,
    lessons: 50,
    duration: '2 sem.',
    students: '1K installations',
    category: 'web',
    iconColor: 'bg-rose-100 text-rose-600',
    imageBg: 'bg-rose-200',
    description: 'Une bibliothèque de composants complète se concentrant sur des ombres nettes, des mises en page à contraste élevé et de superbes animations web pour interfaces React.',
    difficulty: 'Beginner',
    siteUrl: '#',
    githubUrl: 'https://github.com/Roger-Dev/brutalist-ui-catalog',
    syllabus: [
      'Exportation simplifiée de composants modulaires Tailwind CSS',
      'Création d’overlays de modales animées et déclencheurs de notifications',
      'Structuration de panneaux de navigation latéraux ultra fluides',
      'Gestion et documentation complète des cas d’usages',
      'Optimisation de l’adaptation visuelle sur tous types d’écrans'
    ],
    techs: ['typescript', 'react', 'tailwind', 'figma']
  }
];

export const ALL_PROJECTS = [...INITIAL_PROJECTS, ...EXTRA_PROJECTS];
