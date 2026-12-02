const base = import.meta.env.BASE_URL;

export const cvUrl = `${base}CV_2026-11-09_Houcine_Drifi.pdf`;
export const githubUrl = 'https://github.com/dhoucine62';

export const languages = [
  { label: 'HTML / CSS', icon: `${base}icon/HTML.svg`, category: 'Web', detail: 'Structure & interfaces' },
  { label: 'JavaScript', icon: `${base}icon/JavaScript.svg`, category: 'Web', detail: 'Interactions web' },
  { label: 'TypeScript', icon: `${base}icon/TypeScript.svg`, category: 'Web', detail: 'JavaScript typé' },
  { label: 'PHP', icon: `${base}icon/PHP.svg`, category: 'Web', detail: 'Développement serveur' },
  { label: 'Java', icon: `${base}icon/Java.svg`, category: 'Applications', detail: 'Programmation objet' },
  { label: 'Python', icon: `${base}icon/Python.svg`, category: 'Applications', detail: 'Logique & scripts' },
  { label: 'SQL', icon: `${base}icon/SQL.svg`, category: 'Données', detail: 'Bases de données' },
];
