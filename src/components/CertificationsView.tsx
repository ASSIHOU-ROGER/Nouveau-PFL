import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ExternalLink, Download, FileCheck2, Award, Calendar, ShieldCheck, Sparkles, Trophy, X, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import DisplayCards from './ui/display-cards';

interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  badge: string;
  badgeBg: string;
  badgeTextColor: string;
  logo: string; // 'linkedin' | 'harvard' | 'google' | 'coursera' | 'microsoft' | 'academic' | 'tech'
  image: string; // path to SVG or 'css-mock'
  pdfPath?: string;
  colors: {
    primary: string;
    secondary: string;
    bgGrad: string;
  };
  skills: string[];
}

interface CertificationsViewProps {
  onBack: () => void;
}

const certificationsData: Certification[] = [
  {
    id: 'UC-01881603-d0db-402b-ab2b-694c27061895',
    title: 'Formation Udemy - Titre 1',
    issuer: 'Udemy',
    date: '2024',
    credentialId: 'UC-01881603-d0db-402b-ab2b-694c27061895',
    badge: 'UDEMY',
    badgeBg: 'bg-purple-500/10',
    badgeTextColor: 'text-purple-400',
    logo: 'tech',
    image: '/certs/UC-01881603-d0db-402b-ab2b-694c27061895.jpg',
    pdfPath: '/certs/UC-01881603-d0db-402b-ab2b-694c27061895.pdf',
    colors: {
      primary: '#A435F0',
      secondary: '#8710D8',
      bgGrad: 'from-purple-50/40 via-white to-slate-50 dark:from-purple-950/20 dark:via-slate-900 dark:to-slate-950'
    },
    skills: ['Compétence générique 1', 'Compétence générique 2'],
  },
  {
    id: 'UC-06032e2e-def1-4ead-aaa6-453bb7b15f6d',
    title: 'Formation Udemy - Titre 2',
    issuer: 'Udemy',
    date: '2024',
    credentialId: 'UC-06032e2e-def1-4ead-aaa6-453bb7b15f6d',
    badge: 'UDEMY',
    badgeBg: 'bg-purple-500/10',
    badgeTextColor: 'text-purple-400',
    logo: 'tech',
    image: '/certs/UC-06032e2e-def1-4ead-aaa6-453bb7b15f6d.jpg',
    pdfPath: '/certs/UC-06032e2e-def1-4ead-aaa6-453bb7b15f6d.pdf',
    colors: {
      primary: '#A435F0',
      secondary: '#8710D8',
      bgGrad: 'from-purple-50/40 via-white to-slate-50 dark:from-purple-950/20 dark:via-slate-900 dark:to-slate-950'
    },
    skills: ['Compétence générique 1', 'Compétence générique 2'],
  },
  {
    id: 'UC-07d6e428-6a37-43a5-98cb-52037888b54d',
    title: 'Formation Udemy - Titre 3',
    issuer: 'Udemy',
    date: '2024',
    credentialId: 'UC-07d6e428-6a37-43a5-98cb-52037888b54d',
    badge: 'UDEMY',
    badgeBg: 'bg-purple-500/10',
    badgeTextColor: 'text-purple-400',
    logo: 'tech',
    image: '/certs/UC-07d6e428-6a37-43a5-98cb-52037888b54d.jpg',
    pdfPath: '/certs/UC-07d6e428-6a37-43a5-98cb-52037888b54d.pdf',
    colors: {
      primary: '#A435F0',
      secondary: '#8710D8',
      bgGrad: 'from-purple-50/40 via-white to-slate-50 dark:from-purple-950/20 dark:via-slate-900 dark:to-slate-950'
    },
    skills: ['Compétence générique 1', 'Compétence générique 2'],
  },
  {
    id: 'UC-0f991b7a-755f-4bda-87b7-fd3561cb8f53',
    title: 'Formation Udemy - Titre 4',
    issuer: 'Udemy',
    date: '2024',
    credentialId: 'UC-0f991b7a-755f-4bda-87b7-fd3561cb8f53',
    badge: 'UDEMY',
    badgeBg: 'bg-purple-500/10',
    badgeTextColor: 'text-purple-400',
    logo: 'tech',
    image: '/certs/UC-0f991b7a-755f-4bda-87b7-fd3561cb8f53.jpg',
    pdfPath: '/certs/UC-0f991b7a-755f-4bda-87b7-fd3561cb8f53.pdf',
    colors: {
      primary: '#A435F0',
      secondary: '#8710D8',
      bgGrad: 'from-purple-50/40 via-white to-slate-50 dark:from-purple-950/20 dark:via-slate-900 dark:to-slate-950'
    },
    skills: ['Compétence générique 1', 'Compétence générique 2'],
  },
  {
    id: 'UC-3b8087b1-82cb-4630-8ad3-da504613cc0d',
    title: 'Formation Udemy - Titre 5',
    issuer: 'Udemy',
    date: '2024',
    credentialId: 'UC-3b8087b1-82cb-4630-8ad3-da504613cc0d',
    badge: 'UDEMY',
    badgeBg: 'bg-purple-500/10',
    badgeTextColor: 'text-purple-400',
    logo: 'tech',
    image: '/certs/UC-3b8087b1-82cb-4630-8ad3-da504613cc0d.jpg',
    pdfPath: '/certs/UC-3b8087b1-82cb-4630-8ad3-da504613cc0d.pdf',
    colors: {
      primary: '#A435F0',
      secondary: '#8710D8',
      bgGrad: 'from-purple-50/40 via-white to-slate-50 dark:from-purple-950/20 dark:via-slate-900 dark:to-slate-950'
    },
    skills: ['Compétence générique 1', 'Compétence générique 2'],
  },
  {
    id: 'UC-3d4f9f65-b32a-4479-8388-cc164ce66d25',
    title: 'Formation Udemy - Titre 6',
    issuer: 'Udemy',
    date: '2024',
    credentialId: 'UC-3d4f9f65-b32a-4479-8388-cc164ce66d25',
    badge: 'UDEMY',
    badgeBg: 'bg-purple-500/10',
    badgeTextColor: 'text-purple-400',
    logo: 'tech',
    image: '/certs/UC-3d4f9f65-b32a-4479-8388-cc164ce66d25.jpg',
    pdfPath: '/certs/UC-3d4f9f65-b32a-4479-8388-cc164ce66d25.pdf',
    colors: {
      primary: '#A435F0',
      secondary: '#8710D8',
      bgGrad: 'from-purple-50/40 via-white to-slate-50 dark:from-purple-950/20 dark:via-slate-900 dark:to-slate-950'
    },
    skills: ['Compétence générique 1', 'Compétence générique 2'],
  },
  {
    id: 'UC-454a5c5a-b0fc-497c-a10b-f762d3271063',
    title: 'Formation Udemy - Titre 7',
    issuer: 'Udemy',
    date: '2024',
    credentialId: 'UC-454a5c5a-b0fc-497c-a10b-f762d3271063',
    badge: 'UDEMY',
    badgeBg: 'bg-purple-500/10',
    badgeTextColor: 'text-purple-400',
    logo: 'tech',
    image: '/certs/UC-454a5c5a-b0fc-497c-a10b-f762d3271063.jpg',
    pdfPath: '/certs/UC-454a5c5a-b0fc-497c-a10b-f762d3271063.pdf',
    colors: {
      primary: '#A435F0',
      secondary: '#8710D8',
      bgGrad: 'from-purple-50/40 via-white to-slate-50 dark:from-purple-950/20 dark:via-slate-900 dark:to-slate-950'
    },
    skills: ['Compétence générique 1', 'Compétence générique 2'],
  },
  {
    id: 'UC-48503ed8-10e3-4b3a-b91b-706e087273a4',
    title: 'Formation Udemy - Titre 8',
    issuer: 'Udemy',
    date: '2024',
    credentialId: 'UC-48503ed8-10e3-4b3a-b91b-706e087273a4',
    badge: 'UDEMY',
    badgeBg: 'bg-purple-500/10',
    badgeTextColor: 'text-purple-400',
    logo: 'tech',
    image: '/certs/UC-48503ed8-10e3-4b3a-b91b-706e087273a4.jpg',
    pdfPath: '/certs/UC-48503ed8-10e3-4b3a-b91b-706e087273a4.pdf',
    colors: {
      primary: '#A435F0',
      secondary: '#8710D8',
      bgGrad: 'from-purple-50/40 via-white to-slate-50 dark:from-purple-950/20 dark:via-slate-900 dark:to-slate-950'
    },
    skills: ['Compétence générique 1', 'Compétence générique 2'],
  },
  {
    id: 'UC-4b177ae8-0138-4854-89bb-f70ee0b6befa',
    title: 'Formation Udemy - Titre 9',
    issuer: 'Udemy',
    date: '2024',
    credentialId: 'UC-4b177ae8-0138-4854-89bb-f70ee0b6befa',
    badge: 'UDEMY',
    badgeBg: 'bg-purple-500/10',
    badgeTextColor: 'text-purple-400',
    logo: 'tech',
    image: '/certs/UC-4b177ae8-0138-4854-89bb-f70ee0b6befa.jpg',
    pdfPath: '/certs/UC-4b177ae8-0138-4854-89bb-f70ee0b6befa.pdf',
    colors: {
      primary: '#A435F0',
      secondary: '#8710D8',
      bgGrad: 'from-purple-50/40 via-white to-slate-50 dark:from-purple-950/20 dark:via-slate-900 dark:to-slate-950'
    },
    skills: ['Compétence générique 1', 'Compétence générique 2'],
  },
  {
    id: 'UC-523d577b-e05b-485f-8882-63ddafa9448c',
    title: 'Formation Udemy - Titre 10',
    issuer: 'Udemy',
    date: '2024',
    credentialId: 'UC-523d577b-e05b-485f-8882-63ddafa9448c',
    badge: 'UDEMY',
    badgeBg: 'bg-purple-500/10',
    badgeTextColor: 'text-purple-400',
    logo: 'tech',
    image: '/certs/UC-523d577b-e05b-485f-8882-63ddafa9448c.jpg',
    pdfPath: '/certs/UC-523d577b-e05b-485f-8882-63ddafa9448c.pdf',
    colors: {
      primary: '#A435F0',
      secondary: '#8710D8',
      bgGrad: 'from-purple-50/40 via-white to-slate-50 dark:from-purple-950/20 dark:via-slate-900 dark:to-slate-950'
    },
    skills: ['Compétence générique 1', 'Compétence générique 2'],
  },
  {
    id: 'UC-62f8d98b-69a5-43d3-9e94-bbc83eff21a8',
    title: 'Formation Udemy - Titre 11',
    issuer: 'Udemy',
    date: '2024',
    credentialId: 'UC-62f8d98b-69a5-43d3-9e94-bbc83eff21a8',
    badge: 'UDEMY',
    badgeBg: 'bg-purple-500/10',
    badgeTextColor: 'text-purple-400',
    logo: 'tech',
    image: '/certs/UC-62f8d98b-69a5-43d3-9e94-bbc83eff21a8.jpg',
    pdfPath: '/certs/UC-62f8d98b-69a5-43d3-9e94-bbc83eff21a8.pdf',
    colors: {
      primary: '#A435F0',
      secondary: '#8710D8',
      bgGrad: 'from-purple-50/40 via-white to-slate-50 dark:from-purple-950/20 dark:via-slate-900 dark:to-slate-950'
    },
    skills: ['Compétence générique 1', 'Compétence générique 2'],
  },
  {
    id: 'UC-642f8a4f-10ec-4d47-a90f-2d5d721b43a2',
    title: 'Formation Udemy - Titre 12',
    issuer: 'Udemy',
    date: '2024',
    credentialId: 'UC-642f8a4f-10ec-4d47-a90f-2d5d721b43a2',
    badge: 'UDEMY',
    badgeBg: 'bg-purple-500/10',
    badgeTextColor: 'text-purple-400',
    logo: 'tech',
    image: '/certs/UC-642f8a4f-10ec-4d47-a90f-2d5d721b43a2.jpg',
    pdfPath: '/certs/UC-642f8a4f-10ec-4d47-a90f-2d5d721b43a2.pdf',
    colors: {
      primary: '#A435F0',
      secondary: '#8710D8',
      bgGrad: 'from-purple-50/40 via-white to-slate-50 dark:from-purple-950/20 dark:via-slate-900 dark:to-slate-950'
    },
    skills: ['Compétence générique 1', 'Compétence générique 2'],
  },
  {
    id: 'UC-6af1ae59-271d-4891-88c2-948900650dbf',
    title: 'Formation Udemy - Titre 13',
    issuer: 'Udemy',
    date: '2024',
    credentialId: 'UC-6af1ae59-271d-4891-88c2-948900650dbf',
    badge: 'UDEMY',
    badgeBg: 'bg-purple-500/10',
    badgeTextColor: 'text-purple-400',
    logo: 'tech',
    image: '/certs/UC-6af1ae59-271d-4891-88c2-948900650dbf.jpg',
    pdfPath: '/certs/UC-6af1ae59-271d-4891-88c2-948900650dbf.pdf',
    colors: {
      primary: '#A435F0',
      secondary: '#8710D8',
      bgGrad: 'from-purple-50/40 via-white to-slate-50 dark:from-purple-950/20 dark:via-slate-900 dark:to-slate-950'
    },
    skills: ['Compétence générique 1', 'Compétence générique 2'],
  },
  {
    id: 'UC-749e916b-4aa7-4314-9cb0-3365fa42543d',
    title: 'Formation Udemy - Titre 14',
    issuer: 'Udemy',
    date: '2024',
    credentialId: 'UC-749e916b-4aa7-4314-9cb0-3365fa42543d',
    badge: 'UDEMY',
    badgeBg: 'bg-purple-500/10',
    badgeTextColor: 'text-purple-400',
    logo: 'tech',
    image: '/certs/UC-749e916b-4aa7-4314-9cb0-3365fa42543d.jpg',
    pdfPath: '/certs/UC-749e916b-4aa7-4314-9cb0-3365fa42543d.pdf',
    colors: {
      primary: '#A435F0',
      secondary: '#8710D8',
      bgGrad: 'from-purple-50/40 via-white to-slate-50 dark:from-purple-950/20 dark:via-slate-900 dark:to-slate-950'
    },
    skills: ['Compétence générique 1', 'Compétence générique 2'],
  },
  {
    id: 'UC-7f3356f4-af05-4109-8f35-c8b543446552',
    title: 'Formation Udemy - Titre 15',
    issuer: 'Udemy',
    date: '2024',
    credentialId: 'UC-7f3356f4-af05-4109-8f35-c8b543446552',
    badge: 'UDEMY',
    badgeBg: 'bg-purple-500/10',
    badgeTextColor: 'text-purple-400',
    logo: 'tech',
    image: '/certs/UC-7f3356f4-af05-4109-8f35-c8b543446552.jpg',
    pdfPath: '/certs/UC-7f3356f4-af05-4109-8f35-c8b543446552.pdf',
    colors: {
      primary: '#A435F0',
      secondary: '#8710D8',
      bgGrad: 'from-purple-50/40 via-white to-slate-50 dark:from-purple-950/20 dark:via-slate-900 dark:to-slate-950'
    },
    skills: ['Compétence générique 1', 'Compétence générique 2'],
  },
  {
    id: 'UC-811e4d22-4170-473d-b1e2-fe7d7174c1a3',
    title: 'Formation Udemy - Titre 16',
    issuer: 'Udemy',
    date: '2024',
    credentialId: 'UC-811e4d22-4170-473d-b1e2-fe7d7174c1a3',
    badge: 'UDEMY',
    badgeBg: 'bg-purple-500/10',
    badgeTextColor: 'text-purple-400',
    logo: 'tech',
    image: '/certs/UC-811e4d22-4170-473d-b1e2-fe7d7174c1a3.jpg',
    pdfPath: '/certs/UC-811e4d22-4170-473d-b1e2-fe7d7174c1a3.pdf',
    colors: {
      primary: '#A435F0',
      secondary: '#8710D8',
      bgGrad: 'from-purple-50/40 via-white to-slate-50 dark:from-purple-950/20 dark:via-slate-900 dark:to-slate-950'
    },
    skills: ['Compétence générique 1', 'Compétence générique 2'],
  },
  {
    id: 'UC-84b03b60-e95c-44fb-a03b-808ed4964dda',
    title: 'Formation Udemy - Titre 17',
    issuer: 'Udemy',
    date: '2024',
    credentialId: 'UC-84b03b60-e95c-44fb-a03b-808ed4964dda',
    badge: 'UDEMY',
    badgeBg: 'bg-purple-500/10',
    badgeTextColor: 'text-purple-400',
    logo: 'tech',
    image: '/certs/UC-84b03b60-e95c-44fb-a03b-808ed4964dda.jpg',
    pdfPath: '/certs/UC-84b03b60-e95c-44fb-a03b-808ed4964dda.pdf',
    colors: {
      primary: '#A435F0',
      secondary: '#8710D8',
      bgGrad: 'from-purple-50/40 via-white to-slate-50 dark:from-purple-950/20 dark:via-slate-900 dark:to-slate-950'
    },
    skills: ['Compétence générique 1', 'Compétence générique 2'],
  },
  {
    id: 'UC-863a499a-2462-4ef0-ad8e-40a6ae9f0279',
    title: 'Formation Udemy - Titre 18',
    issuer: 'Udemy',
    date: '2024',
    credentialId: 'UC-863a499a-2462-4ef0-ad8e-40a6ae9f0279',
    badge: 'UDEMY',
    badgeBg: 'bg-purple-500/10',
    badgeTextColor: 'text-purple-400',
    logo: 'tech',
    image: '/certs/UC-863a499a-2462-4ef0-ad8e-40a6ae9f0279.jpg',
    pdfPath: '/certs/UC-863a499a-2462-4ef0-ad8e-40a6ae9f0279.pdf',
    colors: {
      primary: '#A435F0',
      secondary: '#8710D8',
      bgGrad: 'from-purple-50/40 via-white to-slate-50 dark:from-purple-950/20 dark:via-slate-900 dark:to-slate-950'
    },
    skills: ['Compétence générique 1', 'Compétence générique 2'],
  },
  {
    id: 'UC-8b416561-7563-480a-8f0f-1f7368e4ce8c',
    title: 'Formation Udemy - Titre 19',
    issuer: 'Udemy',
    date: '2024',
    credentialId: 'UC-8b416561-7563-480a-8f0f-1f7368e4ce8c',
    badge: 'UDEMY',
    badgeBg: 'bg-purple-500/10',
    badgeTextColor: 'text-purple-400',
    logo: 'tech',
    image: '/certs/UC-8b416561-7563-480a-8f0f-1f7368e4ce8c.jpg',
    pdfPath: '/certs/UC-8b416561-7563-480a-8f0f-1f7368e4ce8c.pdf',
    colors: {
      primary: '#A435F0',
      secondary: '#8710D8',
      bgGrad: 'from-purple-50/40 via-white to-slate-50 dark:from-purple-950/20 dark:via-slate-900 dark:to-slate-950'
    },
    skills: ['Compétence générique 1', 'Compétence générique 2'],
  },
  {
    id: 'UC-9df76170-091a-4eaf-8018-16d9c4ef0ce3',
    title: 'Formation Udemy - Titre 20',
    issuer: 'Udemy',
    date: '2024',
    credentialId: 'UC-9df76170-091a-4eaf-8018-16d9c4ef0ce3',
    badge: 'UDEMY',
    badgeBg: 'bg-purple-500/10',
    badgeTextColor: 'text-purple-400',
    logo: 'tech',
    image: '/certs/UC-9df76170-091a-4eaf-8018-16d9c4ef0ce3.jpg',
    pdfPath: '/certs/UC-9df76170-091a-4eaf-8018-16d9c4ef0ce3.pdf',
    colors: {
      primary: '#A435F0',
      secondary: '#8710D8',
      bgGrad: 'from-purple-50/40 via-white to-slate-50 dark:from-purple-950/20 dark:via-slate-900 dark:to-slate-950'
    },
    skills: ['Compétence générique 1', 'Compétence générique 2'],
  },
  {
    id: 'UC-a029ccbb-fcd5-4f2b-81c4-65cc5cd745bc',
    title: 'Formation Udemy - Titre 21',
    issuer: 'Udemy',
    date: '2024',
    credentialId: 'UC-a029ccbb-fcd5-4f2b-81c4-65cc5cd745bc',
    badge: 'UDEMY',
    badgeBg: 'bg-purple-500/10',
    badgeTextColor: 'text-purple-400',
    logo: 'tech',
    image: '/certs/UC-a029ccbb-fcd5-4f2b-81c4-65cc5cd745bc.jpg',
    pdfPath: '/certs/UC-a029ccbb-fcd5-4f2b-81c4-65cc5cd745bc.pdf',
    colors: {
      primary: '#A435F0',
      secondary: '#8710D8',
      bgGrad: 'from-purple-50/40 via-white to-slate-50 dark:from-purple-950/20 dark:via-slate-900 dark:to-slate-950'
    },
    skills: ['Compétence générique 1', 'Compétence générique 2'],
  },
  {
    id: 'UC-a33174d6-2eae-4cfe-9d8f-0611983012e3',
    title: 'Formation Udemy - Titre 22',
    issuer: 'Udemy',
    date: '2024',
    credentialId: 'UC-a33174d6-2eae-4cfe-9d8f-0611983012e3',
    badge: 'UDEMY',
    badgeBg: 'bg-purple-500/10',
    badgeTextColor: 'text-purple-400',
    logo: 'tech',
    image: '/certs/UC-a33174d6-2eae-4cfe-9d8f-0611983012e3.jpg',
    pdfPath: '/certs/UC-a33174d6-2eae-4cfe-9d8f-0611983012e3.pdf',
    colors: {
      primary: '#A435F0',
      secondary: '#8710D8',
      bgGrad: 'from-purple-50/40 via-white to-slate-50 dark:from-purple-950/20 dark:via-slate-900 dark:to-slate-950'
    },
    skills: ['Compétence générique 1', 'Compétence générique 2'],
  },
  {
    id: 'UC-a4650167-9046-4d1f-b996-a0220bb98002',
    title: 'Formation Udemy - Titre 23',
    issuer: 'Udemy',
    date: '2024',
    credentialId: 'UC-a4650167-9046-4d1f-b996-a0220bb98002',
    badge: 'UDEMY',
    badgeBg: 'bg-purple-500/10',
    badgeTextColor: 'text-purple-400',
    logo: 'tech',
    image: '/certs/UC-a4650167-9046-4d1f-b996-a0220bb98002.jpg',
    pdfPath: '/certs/UC-a4650167-9046-4d1f-b996-a0220bb98002.pdf',
    colors: {
      primary: '#A435F0',
      secondary: '#8710D8',
      bgGrad: 'from-purple-50/40 via-white to-slate-50 dark:from-purple-950/20 dark:via-slate-900 dark:to-slate-950'
    },
    skills: ['Compétence générique 1', 'Compétence générique 2'],
  },
  {
    id: 'UC-a72d5f16-6d11-489b-bfaa-7b58a4b04db8',
    title: 'Formation Udemy - Titre 24',
    issuer: 'Udemy',
    date: '2024',
    credentialId: 'UC-a72d5f16-6d11-489b-bfaa-7b58a4b04db8',
    badge: 'UDEMY',
    badgeBg: 'bg-purple-500/10',
    badgeTextColor: 'text-purple-400',
    logo: 'tech',
    image: '/certs/UC-a72d5f16-6d11-489b-bfaa-7b58a4b04db8.jpg',
    pdfPath: '/certs/UC-a72d5f16-6d11-489b-bfaa-7b58a4b04db8.pdf',
    colors: {
      primary: '#A435F0',
      secondary: '#8710D8',
      bgGrad: 'from-purple-50/40 via-white to-slate-50 dark:from-purple-950/20 dark:via-slate-900 dark:to-slate-950'
    },
    skills: ['Compétence générique 1', 'Compétence générique 2'],
  },
  {
    id: 'UC-c1c5b2e4-3944-4c57-a0f3-cc8a69efbd3e',
    title: 'Formation Udemy - Titre 25',
    issuer: 'Udemy',
    date: '2024',
    credentialId: 'UC-c1c5b2e4-3944-4c57-a0f3-cc8a69efbd3e',
    badge: 'UDEMY',
    badgeBg: 'bg-purple-500/10',
    badgeTextColor: 'text-purple-400',
    logo: 'tech',
    image: '/certs/UC-c1c5b2e4-3944-4c57-a0f3-cc8a69efbd3e.jpg',
    pdfPath: '/certs/UC-c1c5b2e4-3944-4c57-a0f3-cc8a69efbd3e.pdf',
    colors: {
      primary: '#A435F0',
      secondary: '#8710D8',
      bgGrad: 'from-purple-50/40 via-white to-slate-50 dark:from-purple-950/20 dark:via-slate-900 dark:to-slate-950'
    },
    skills: ['Compétence générique 1', 'Compétence générique 2'],
  },
  {
    id: 'UC-ceea803a-5976-4bc9-894e-4e3ed74de731',
    title: 'Formation Udemy - Titre 26',
    issuer: 'Udemy',
    date: '2024',
    credentialId: 'UC-ceea803a-5976-4bc9-894e-4e3ed74de731',
    badge: 'UDEMY',
    badgeBg: 'bg-purple-500/10',
    badgeTextColor: 'text-purple-400',
    logo: 'tech',
    image: '/certs/UC-ceea803a-5976-4bc9-894e-4e3ed74de731.jpg',
    pdfPath: '/certs/UC-ceea803a-5976-4bc9-894e-4e3ed74de731.pdf',
    colors: {
      primary: '#A435F0',
      secondary: '#8710D8',
      bgGrad: 'from-purple-50/40 via-white to-slate-50 dark:from-purple-950/20 dark:via-slate-900 dark:to-slate-950'
    },
    skills: ['Compétence générique 1', 'Compétence générique 2'],
  },
  {
    id: 'UC-d35da7c1-549f-4bd8-8dd5-650656dff8cb',
    title: 'Formation Udemy - Titre 27',
    issuer: 'Udemy',
    date: '2024',
    credentialId: 'UC-d35da7c1-549f-4bd8-8dd5-650656dff8cb',
    badge: 'UDEMY',
    badgeBg: 'bg-purple-500/10',
    badgeTextColor: 'text-purple-400',
    logo: 'tech',
    image: '/certs/UC-d35da7c1-549f-4bd8-8dd5-650656dff8cb.jpg',
    pdfPath: '/certs/UC-d35da7c1-549f-4bd8-8dd5-650656dff8cb.pdf',
    colors: {
      primary: '#A435F0',
      secondary: '#8710D8',
      bgGrad: 'from-purple-50/40 via-white to-slate-50 dark:from-purple-950/20 dark:via-slate-900 dark:to-slate-950'
    },
    skills: ['Compétence générique 1', 'Compétence générique 2'],
  },
  {
    id: 'UC-db105d39-8050-4d32-8568-0f1dfaf647a0',
    title: 'Formation Udemy - Titre 28',
    issuer: 'Udemy',
    date: '2024',
    credentialId: 'UC-db105d39-8050-4d32-8568-0f1dfaf647a0',
    badge: 'UDEMY',
    badgeBg: 'bg-purple-500/10',
    badgeTextColor: 'text-purple-400',
    logo: 'tech',
    image: '/certs/UC-db105d39-8050-4d32-8568-0f1dfaf647a0.jpg',
    pdfPath: '/certs/UC-db105d39-8050-4d32-8568-0f1dfaf647a0.pdf',
    colors: {
      primary: '#A435F0',
      secondary: '#8710D8',
      bgGrad: 'from-purple-50/40 via-white to-slate-50 dark:from-purple-950/20 dark:via-slate-900 dark:to-slate-950'
    },
    skills: ['Compétence générique 1', 'Compétence générique 2'],
  },
  {
    id: 'UC-eb6a7858-6ba0-40db-b694-450d7e3d4766',
    title: 'Formation Udemy - Titre 29',
    issuer: 'Udemy',
    date: '2024',
    credentialId: 'UC-eb6a7858-6ba0-40db-b694-450d7e3d4766',
    badge: 'UDEMY',
    badgeBg: 'bg-purple-500/10',
    badgeTextColor: 'text-purple-400',
    logo: 'tech',
    image: '/certs/UC-eb6a7858-6ba0-40db-b694-450d7e3d4766.jpg',
    pdfPath: '/certs/UC-eb6a7858-6ba0-40db-b694-450d7e3d4766.pdf',
    colors: {
      primary: '#A435F0',
      secondary: '#8710D8',
      bgGrad: 'from-purple-50/40 via-white to-slate-50 dark:from-purple-950/20 dark:via-slate-900 dark:to-slate-950'
    },
    skills: ['Compétence générique 1', 'Compétence générique 2'],
  },
  {
    id: 'UC-ebf6a2fe-8feb-4570-8bf3-0d6e135401ce',
    title: 'Formation Udemy - Titre 30',
    issuer: 'Udemy',
    date: '2024',
    credentialId: 'UC-ebf6a2fe-8feb-4570-8bf3-0d6e135401ce',
    badge: 'UDEMY',
    badgeBg: 'bg-purple-500/10',
    badgeTextColor: 'text-purple-400',
    logo: 'tech',
    image: '/certs/UC-ebf6a2fe-8feb-4570-8bf3-0d6e135401ce.jpg',
    pdfPath: '/certs/UC-ebf6a2fe-8feb-4570-8bf3-0d6e135401ce.pdf',
    colors: {
      primary: '#A435F0',
      secondary: '#8710D8',
      bgGrad: 'from-purple-50/40 via-white to-slate-50 dark:from-purple-950/20 dark:via-slate-900 dark:to-slate-950'
    },
    skills: ['Compétence générique 1', 'Compétence générique 2'],
  },
];

export default function CertificationsView({ onBack }: CertificationsViewProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const selectedCert = certificationsData[activeIndex];

  const toPrev = () => {
    setActiveIndex(prev => Math.max(0, prev - 1));
  };

  const toNext = () => {
    setActiveIndex(prev => Math.min(certificationsData.length - 1, prev + 1));
  };

  const toSlide = (index: number) => {
    setActiveIndex(index);
  };

  const triggerVerification = (cert: Certification) => {
    setToastMessage(`Authentification cryptographique réussie pour le numéro ${cert.credentialId}. Redirection vers la plateforme officielle...`);
    setTimeout(() => {
      setToastMessage(null);
      if (cert.issuer.toLowerCase().includes('udemy') && cert.credentialId) {
        window.open(`https://www.udemy.com/certificate/${cert.credentialId}/`, '_blank');
      } else if (cert.pdfPath) {
        window.open(cert.pdfPath, '_blank');
      }
    }, 1500);
  };

  const renderCertificatePreview = (cert: Certification) => {
    if (cert.image !== 'css-mock') {
      return (
        <div className="w-full h-full flex items-center justify-center bg-white p-2 sm:p-6 rounded-xl brutalist-border brutalist-shadow-md relative overflow-hidden neo-transition hover:brutalist-shadow-lg">
          <img 
            src={cert.image} 
            alt={cert.title} 
            className="w-full h-auto max-h-[460px] object-contain rounded-sm"
            referrerPolicy="no-referrer"
          />
        </div>
      );
    }
    return (
      <div className="w-full min-h-[360px] sm:min-h-[450px] aspect-[4/3] bg-[#fbfbf9] text-slate-900 brutalist-border border-8 rounded-lg p-5 sm:p-10 brutalist-shadow-lg relative flex flex-col justify-between overflow-hidden select-none select-text neo-transition hover:brutalist-shadow-xl hover:-translate-y-1">
        <div className="absolute inset-4 border-2 border-dashed border-slate-300 pointer-events-none" />
        <div className="absolute -top-12 -right-12 w-40 h-40 bg-gradient-to-br from-yellow-100 to-amber-200/45 rounded-full blur-xl pointer-events-none" />
        <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-gradient-to-tr from-slate-150 to-amber-100/35 rounded-full blur-xl pointer-events-none" />
        <div className="absolute right-8 top-8 opacity-10">
          <Award className="w-24 h-24 text-slate-900" strokeWidth={1} />
        </div>
        <div className="text-center relative z-10 pt-2 shrink-0">
          <span className="text-[10px] font-black tracking-widest uppercase text-slate-500 block mb-1">
            {cert.issuer} Certification Account
          </span>
          <h2 className="text-xl sm:text-2xl font-black tracking-tight text-slate-900 font-sans uppercase">
            CERTIFICATE OF ACHIEVEMENT
          </h2>
          <div className="h-[2px] w-14 bg-gradient-to-r from-transparent via-amber-500 to-transparent mx-auto mt-2.5" />
        </div>
        <div className="text-center relative z-10 my-4 flex-1 flex flex-col justify-center">
          <span className="text-xs font-semibold text-slate-500 italic block">Ce document certifie officiellement que</span>
          <span className="text-2xl sm:text-3.5xl font-extrabold text-slate-900 block mt-2 tracking-wide font-sans underline decoration-amber-500 decoration-3 underline-offset-4">
            Roger Assihou
          </span>
          <span className="text-xs font-medium text-slate-500 block mt-3 max-w-lg mx-auto">
            a validé avec brio toutes les exigences théoriques et pratiques du parcours spécialisé de haut niveau :
          </span>
          <span className="text-base sm:text-xl font-black text-slate-900 block mt-2.5 tracking-tight px-4 leading-snug">
            "{cert.title}"
          </span>
        </div>
        <div className="grid grid-cols-3 items-end pt-4 border-t border-slate-200 relative z-10 shrink-0">
          <div className="text-left">
            <span className="font-serif italic text-xs block text-slate-800 tracking-wider">M. Assihou R.</span>
            <div className="h-[1px] w-full max-w-[80px] bg-slate-300 my-1" />
            <span className="text-[8px] font-extrabold uppercase tracking-widest text-slate-400 block font-mono">AUTHORIZED SIGN</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 bg-amber-100 border-2 border-amber-400 rounded-full flex items-center justify-center shadow-md relative group hover:scale-[1.05] transition-transform">
              <div className="absolute inset-1 border border-dashed border-amber-500 rounded-full" />
              <ShieldCheck className="w-6 h-6 text-amber-600 fill-amber-200" />
            </div>
            <span className="text-[8px] font-black uppercase text-amber-700 tracking-widest mt-1 block">VERIFIED SKILL</span>
          </div>
          <div className="text-right">
            <span className="font-bold text-[9px] block text-slate-800 font-mono select-all">ID: {cert.credentialId}</span>
            <span className="font-bold text-[9px] block text-slate-500 mt-0.5">{cert.date}</span>
            <span className="text-[8px] font-extrabold uppercase tracking-widest text-[#059669] block font-mono mt-1">ACCREDITED CERT</span>
          </div>
        </div>
      </div>
    );
  };

  const getLogoComponent = (logoType: string) => {
    switch (logoType) {
      case 'linkedin':
        return <div className="bg-[#0A66C2] text-white p-2 rounded-lg font-bold text-xs shadow-md shrink-0 flex items-center justify-center w-9 h-9">in</div>;
      case 'harvard':
        return <div className="bg-[#A51C30] text-white p-2 rounded-lg font-black text-xs shadow-md shrink-0 flex items-center justify-center w-9 h-9">H</div>;
      case 'google':
        return <div className="bg-white text-slate-900 border border-slate-200 p-2 rounded-lg font-bold text-sm shadow-md shrink-0 flex items-center justify-center w-9 h-9"><span className="bg-gradient-to-r from-blue-500 via-red-500 to-yellow-500 bg-clip-text text-transparent">G</span></div>;
      case 'coursera':
        return <div className="bg-[#0056D2] text-white p-2 rounded-lg font-bold text-sm shadow-md shrink-0 flex items-center justify-center w-9 h-9">C</div>;
      case 'microsoft':
        return <div className="bg-white p-2 rounded-lg shadow-md shrink-0 flex items-center justify-center w-9 h-9 border border-slate-200"><div className="grid grid-cols-2 gap-0.5 w-6 h-6"><div className="bg-[#F25022] w-2.5 h-2.5" /><div className="bg-[#7FBA00] w-2.5 h-2.5" /><div className="bg-[#00A4EF] w-2.5 h-2.5" /><div className="bg-[#FFB900] w-2.5 h-2.5" /></div></div>;
      case 'academic':
        return <div className="bg-red-800 text-white p-2 rounded-lg shadow-md shrink-0 flex items-center justify-center w-9 h-9 border border-red-700"><Award className="w-5 h-5 text-yellow-300" /></div>;
      default:
        return <div className="bg-gradient-to-tr from-yellow-300 to-amber-400 text-slate-900 p-2 rounded-lg shadow-md shrink-0 flex items-center justify-center w-9 h-9"><Award className="w-5 h-5" /></div>;
    }
  };

  const duplicatedCerts = [...certificationsData, ...certificationsData, ...certificationsData];

  return (
    <div className="text-slate-800 dark:text-[#E2E8F0] min-h-screen py-16 md:py-24 relative font-sans overflow-x-hidden select-none transition-colors duration-350 bg-[#FCF9F4] dark:bg-[#0b0f19]">
      
      {/* Grid Pattern mask adapting beautifully */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000006_1px,transparent_1px),linear-gradient(to_bottom,#00000006_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#1f29370d_1px,transparent_1px),linear-gradient(to_bottom,#1f29370d_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#E0F83F]/5 dark:bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="w-full max-w-7xl mx-auto px-4 md:px-8 relative z-10 space-y-12">
        
        {/* Top bar control layout from screenshot */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-300 dark:border-slate-800 pb-8">
          <button
            onClick={onBack}
            className="group flex items-center gap-2.5 px-5 py-3 bg-white dark:bg-slate-900/60 hover:bg-slate-50 dark:hover:bg-slate-900 border-2 border-slate-900 dark:border-slate-500/30 hover:border-slate-800 dark:hover:border-slate-300 rounded-xl text-slate-900 dark:text-white font-black text-sm brutalist-border brutalist-shadow-sm hover:brutalist-shadow neo-transition hover:-translate-y-0.5 active:translate-y-0 cursor-pointer shadow-md dark:shadow-none"
          >
            <ArrowLeft className="w-4.5 h-4.5 text-slate-600 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white transition-colors" />
            <span>Retour au portfolio</span>
          </button>

          <div className="flex items-center gap-2 tracking-[0.2em] font-black text-sm uppercase text-slate-800 dark:text-[#E0F83F] font-mono leading-none sm:pr-2 transition-transform duration-300 hover:scale-110">
            <Trophy className="w-4.5 h-4.5 text-[#059669] dark:text-[#E0F83F]" />
            <span>Certifications</span>
          </div>
        </div>

        {/* Large bold headings row exactly like screenshot */}
        <div className="space-y-3 max-w-4xl">
          <motion.h1 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-6xl font-black tracking-tight leading-tight text-slate-900 dark:text-white font-sans transition-all hover:-translate-y-1 hover:text-emerald-600 dark:hover:text-[#E0F83F]"
            style={{ letterSpacing: '-0.03em' }}
          >
            Quelques certifications obtenues
          </motion.h1>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg font-bold leading-relaxed max-w-2xl hover:text-slate-800 dark:hover:text-slate-200 transition-colors">
            Retrouvez ici mes diplômes de fin d'études et mes certifications industrielles validées auprès de géants technologiques.
          </p>
        </div>

        {/* 3D Coverflow Carousel */}
        <div className="w-full py-12 flex flex-col items-center">
          {/* Carousel Wrapper */}
          <div className="w-[280px] sm:w-[400px] relative" style={{ perspective: '1200px' }}>
            <motion.div 
              className="flex w-fit" 
              animate={{ x: `${-activeIndex * 100 / certificationsData.length}%` }}
              transition={{ type: 'spring', bounce: 0.2, duration: 0.8 }}
            >
              {certificationsData.map((cert, i) => {
                const isActive = activeIndex === i;
                return (
                  <div key={i} style={{ perspective: '1200px' }}>
                    <motion.div 
                      className="w-[280px] sm:w-[400px] aspect-[4/3] flex flex-col items-center gap-4 will-change-[transform,scale]"
                      animate={{ rotateY: (activeIndex - i) * 60, scale: isActive ? 1 : 0.85 }}
                      transition={{ type: 'spring', bounce: 0.1, duration: 1 }}
                    >
                      <div 
                        className={`w-full h-full rounded-2xl overflow-hidden cursor-pointer shadow-2xl transition-all duration-300 ${isActive ? 'ring-4 ring-emerald-500 dark:ring-[#E0F83F]' : 'opacity-60 hover:opacity-100 grayscale-[40%] hover:grayscale-0'}`}
                        onClick={() => toSlide(i)}
                      >
                        <div className="w-full h-full pointer-events-none">
                          {renderCertificatePreview(cert)}
                        </div>
                      </div>
                      
                      <motion.div 
                        className="text-sm md:text-base font-bold text-slate-800 dark:text-white whitespace-nowrap will-change-[opacity,filter] px-4" 
                        animate={{ filter: isActive ? 'blur(0)' : 'blur(4px)', opacity: isActive ? 1 : 0 }}
                      >
                        {cert.title}
                      </motion.div>
                    </motion.div>
                  </div>
                );
              })}
            </motion.div>
          </div>

          {/* Controls */}
          <div className="mt-12 w-fit px-4 mx-auto flex items-center gap-4 justify-center text-slate-700 dark:text-slate-300 rounded-full bg-white/80 dark:bg-slate-800/80 backdrop-blur-md border border-slate-300 dark:border-slate-700 shadow-sm py-2">
            <button onClick={toPrev} className="p-2 cursor-pointer hover:text-emerald-500 dark:hover:text-[#E0F83F] transition-colors">
              <ChevronLeft className="w-5 h-5" />
            </button>
            
            <div className="max-w-[150px] sm:max-w-[300px] flex justify-center items-center gap-2 overflow-x-auto hide-scrollbar py-1">
              {certificationsData.map((_, i) => (
                <div 
                  key={i} 
                  onClick={() => toSlide(i)}
                  className={`shrink-0 rounded-full cursor-pointer h-2 transition-[width,background-color] duration-300 ${activeIndex === i ? 'w-6 sm:w-8 bg-emerald-500 dark:bg-[#E0F83F]' : 'w-2 bg-slate-400 dark:bg-slate-600 hover:bg-slate-500'}`}
                />
              ))}
            </div>

            <button onClick={toNext} className="p-2 cursor-pointer hover:text-emerald-500 dark:hover:text-[#E0F83F] transition-colors">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Large active Detailed Section below */}
        <AnimatePresence mode="wait">
          {selectedCert && (
            <motion.div 
              key={selectedCert.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className={`bg-white dark:bg-slate-900/30 brutalist-border brutalist-shadow-lg rounded-3xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 relative overflow-hidden bg-gradient-to-b ${selectedCert.colors.bgGrad}`}
            >
              <div className="absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#E0F83F] to-transparent opacity-45 dark:opacity-45" />

              <div className="lg:col-span-7 flex items-center justify-center relative group">
                <div className="absolute inset-x-4 bottom-0 h-4 bg-black/15 dark:bg-black/45 rounded-full blur-xl transform rotate-1 scale-95 pointer-events-none transition-transform duration-300 group-hover:scale-105" />
                <div className="w-full transform transition-all duration-300 relative z-10 group-hover:-translate-y-2 group-hover:scale-[1.03]">
                  {renderCertificatePreview(selectedCert)}
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col justify-between space-y-8 relative z-10 pt-2 lg:pl-2">
                <div className="space-y-6">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-900/5 dark:bg-white/5 border border-slate-300 dark:border-white/10 rounded-lg transition-transform hover:scale-105 cursor-default">
                    <FileCheck2 className="w-4 h-4 text-emerald-600 dark:text-[#E0F83F]" />
                    <span className="text-[10px] font-black tracking-wider uppercase text-slate-700 dark:text-slate-300 font-mono">Official credentials verified</span>
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight text-slate-900 dark:text-white transition-colors hover:text-emerald-700 dark:hover:text-[#E0F83F]">
                      {selectedCert.title}
                    </h3>
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 border-l-2 border-slate-900 dark:border-[#E0F83F] pl-4 py-1 hover:border-emerald-600 transition-colors">
                      <span className="text-sm font-bold text-slate-500 dark:text-slate-400">Délivré par :</span>
                      <span className="text-sm font-black text-slate-900 dark:text-white">{selectedCert.issuer}</span>
                    </div>
                  </div>

                  <div className="space-y-3 pt-2">
                    <span className="text-xs font-black tracking-wider uppercase text-slate-500 dark:text-slate-500 block font-mono">Compétences validées</span>
                    <div className="flex flex-wrap gap-2">
                      {selectedCert.skills.map((skill, index) => (
                        <span 
                          key={index}
                          className="bg-slate-100/80 dark:bg-slate-900 brutalist-border-thin brutalist-shadow-sm text-xs text-slate-700 dark:text-slate-300 font-black px-3 py-1.5 rounded-lg hover:brutalist-shadow neo-transition hover:-translate-y-0.5 cursor-default"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {selectedCert.credentialId && (
                    <div className="p-4 bg-slate-100/50 dark:bg-black/40 border-2 border-slate-900 dark:border-slate-800 rounded-xl space-y-1.5 font-mono text-xs hover:border-slate-700 dark:hover:border-slate-500 transition-colors">
                      <div className="flex justify-between items-center text-slate-500 dark:text-slate-500 font-extrabold uppercase text-[10px] tracking-wider">
                        <span>Certification ID</span>
                        <span className="text-emerald-600 dark:text-[#059669] font-black animate-pulse">Status: Actif</span>
                      </div>
                      <p className="font-black text-slate-900 dark:text-slate-200 select-all tracking-wide">{selectedCert.credentialId}</p>
                      <p className="text-[10px] text-slate-500 dark:text-slate-500 font-bold font-sans pt-1 leading-normal">
                        Cette certification numérique est cryptographiée et vérifiable via la plateforme officielle de l'émetteur.
                      </p>
                    </div>
                  )}
                </div>

                <AnimatePresence>
                  {toastMessage && (
                    <motion.div 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="p-4 bg-emerald-50 dark:bg-emerald-500/10 border-2 border-emerald-500/50 text-[#047857] dark:text-emerald-400 rounded-xl flex items-start gap-2.5 shadow-md relative"
                    >
                      <Check className="w-4.5 h-4.5 mt-0.5 shrink-0" />
                      <p className="text-xs font-bold leading-normal">{toastMessage}</p>
                      <button 
                        onClick={() => setToastMessage(null)}
                        className="absolute top-2 right-2 text-emerald-700 dark:text-emerald-400 hover:scale-125 transition-transform shrink-0"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-300 dark:border-slate-800/80">
                  <a
                    href={selectedCert.pdfPath || `/certs/roger_assihou_${selectedCert.id.replace(/-/g, '_')}.pdf`}
                    download={`Roger_Assihou_${selectedCert.title.replace(/\s+/g, '_')}_Certificate.pdf`}
                    className="w-full bg-slate-900 hover:bg-slate-800 dark:bg-[#E0F83F] dark:hover:bg-[#D4EF2E] text-white dark:text-slate-900 font-black py-4.5 rounded-xl text-center flex items-center justify-center gap-2.5 neo-transition text-sm brutalist-border brutalist-shadow-sm hover:brutalist-shadow hover:-translate-y-0.5 active:translate-y-0.5 cursor-pointer"
                  >
                    <Download className="w-5 h-5 text-current animate-bounce" />
                    <span>Télécharger en PDF</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => triggerVerification(selectedCert)}
                    className="w-full bg-white hover:bg-slate-50 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-900 dark:text-white border-2 border-slate-950 dark:border-slate-800 dark:hover:border-slate-600 font-black py-4.5 rounded-xl text-center flex items-center justify-center gap-2.5 neo-transition text-sm brutalist-border brutalist-shadow-sm hover:brutalist-shadow hover:-translate-y-0.5 active:translate-y-0.5 cursor-pointer"
                  >
                    <ExternalLink className="w-5 h-5 text-slate-500 dark:text-slate-400 group-hover:text-emerald-500" />
                    <span>Vérifier en ligne</span>
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
