const fs = require('fs');
const files = fs.readdirSync('public/certs');
const ids = [...new Set(files.filter(f => f.startsWith('UC-')).map(f => f.replace(/\.(jpg|pdf)$/, '')))];

let out = '';
ids.forEach((id, i) => {
  out += `  {
    id: '${id}',
    title: 'Formation Udemy - Titre ${i + 1}',
    issuer: 'Udemy',
    date: '2024',
    credentialId: '${id}',
    badge: 'UDEMY',
    badgeBg: 'bg-purple-500/10',
    badgeTextColor: 'text-purple-400',
    logo: 'tech',
    image: '/certs/${id}.jpg',
    pdfPath: '/certs/${id}.pdf',
    colors: {
      primary: '#A435F0',
      secondary: '#8710D8',
      bgGrad: 'from-purple-50/40 via-white to-slate-50 dark:from-purple-950/20 dark:via-slate-900 dark:to-slate-950'
    },
    skills: ['Compétence générique 1', 'Compétence générique 2'],
  },
`;
});

fs.writeFileSync('generated_certs.txt', out);
