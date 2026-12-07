import type { Text } from './types';

export interface SkillGroup {
  name: Text;
  items: (string | Text)[];
}

export const skills: SkillGroup[] = [
  { name: { es: 'Backend', en: 'Backend' }, items: ['NestJS', 'Node.js', 'TypeScript', 'Java', 'Spring Boot', 'C#', '.NET Core', 'PHP/Laravel'] },
  { name: { es: 'Datos', en: 'Data' }, items: ['PostgreSQL', 'MySQL', 'SQL Server', 'MongoDB', 'Redis', 'Meilisearch', 'Supabase'] },
  { name: { es: 'Arquitectura', en: 'Architecture' }, items: [{ es: 'Microservicios', en: 'Microservices' }, { es: 'APIs REST', en: 'REST APIs' }, 'OAuth', 'JWT', { es: 'Colas', en: 'Queues' }, 'SOLID', 'DDD'] },
  { name: { es: 'Frontend', en: 'Frontend' }, items: ['Angular', 'Ionic', 'React', 'Next.js'] },
  { name: { es: 'Despliegue', en: 'Deployment' }, items: ['Vercel', 'GitHub Pages', 'Docker'] },
  { name: { es: 'Forma de trabajo', en: 'Workflow' }, items: ['Git', 'GitHub', 'GitLab', 'Scrum', { es: 'OpenSpec (desarrollo guiado por especificaciones)', en: 'OpenSpec (spec-driven development)' }, 'Claude Code'] },
];

export interface Study {
  title: Text;
  place: string;
  when: Text;
}

export const education: Study[] = [
  {
    title: {
      es: 'Maestría en Ingeniería para la Industria, especialización en Ciencias de la Computación',
      en: 'Master’s in Engineering for Industry, specialization in Computer Science',
    },
    place: 'Universidad de San Carlos de Guatemala, CUNOC',
    when: { es: 'En curso, desde 2024', en: 'In progress, since 2024' },
  },
  {
    title: {
      es: 'Ingeniería en Ciencias y Sistemas',
      en: 'B.Eng. in Computer Science and Systems',
    },
    place: 'Universidad de San Carlos de Guatemala, CUNOC',
    when: { es: 'Graduado en diciembre de 2024', en: 'Graduated December 2024' },
  },
];

export const certifications: Study[] = [
  {
    title: { es: 'Registered Scrum Team Member', en: 'Registered Scrum Team Member' },
    place: 'Scrum Inc.',
    when: { es: '2023', en: '2023' },
  },
  {
    title: { es: 'Profesional Ágil Entrenado', en: 'Trained Agile Professional' },
    place: 'Centro de Transformación Ágil BI',
    when: { es: '2023', en: '2023' },
  },
];

export const languages: Text[] = [
  { es: 'Español, nativo', en: 'Spanish, native' },
  { es: 'Inglés, intermedio', en: 'English, intermediate' },
];
