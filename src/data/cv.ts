import type { Lang } from './types';

/** Nombre del PDF que se genera para cada idioma (dentro de /cv/). */
export function cvFile(lang: Lang): string {
  return lang === 'es' ? 'Bryan-Gomez-CV.pdf' : 'Bryan-Gomez-CV-EN.pdf';
}

/** Títulos de las secciones del CV. */
export const cvLabels = {
  es: {
    profile: 'Perfil profesional',
    experience: 'Experiencia laboral',
    projects: 'Proyectos',
    education: 'Educación',
    certifications: 'Certificaciones',
    skills: 'Habilidades técnicas',
    community: 'Comunidad',
    languages: 'Idiomas',
    references: 'Referencias',
    referencesOnRequest: 'Referencias disponibles a solicitud.',
    team: 'en equipo',
    personal: 'personal',
  },
  en: {
    profile: 'Professional summary',
    experience: 'Work experience',
    projects: 'Projects',
    education: 'Education',
    certifications: 'Certifications',
    skills: 'Technical skills',
    community: 'Community',
    languages: 'Languages',
    references: 'References',
    referencesOnRequest: 'References available on request.',
    team: 'team',
    personal: 'personal',
  },
} as const;
