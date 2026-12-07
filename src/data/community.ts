import type { Text } from './types';

export interface Activity {
  title: Text;
  org: Text;
  period: Text;
  /** Qué hiciste, en pocas líneas. */
  points: Text[];
  link?: { label: Text; href: string };
}

/**
 * Docencia. Para agregar otro curso, copia el bloque y cambia los datos.
 */
export const teaching: Activity[] = [
  {
    title: {
      es: 'Catedrático de Sistemas de Bases de Datos 1',
      en: 'Lecturer, Database Systems 1',
    },
    org: {
      es: 'Centro Universitario de Occidente (CUNOC), USAC',
      en: 'Centro Universitario de Occidente (CUNOC), USAC',
    },
    period: { es: 'Desde el segundo semestre de 2026', en: 'Since the second semester of 2026' },
    points: [
      {
        es: 'Doy las clases magistrales y los laboratorios del curso.',
        en: 'I teach the course lectures and its labs.',
      },
      {
        es: 'Diseño las prácticas y los proyectos, y los califico.',
        en: 'I design the assignments and projects, and grade them.',
      },
      {
        es: 'Preparo el material del curso, incluidas herramientas interactivas para practicar álgebra relacional, normalización e inyección SQL.',
        en: 'I prepare the course material, including interactive tools to practice relational algebra, normalization and SQL injection.',
      },
    ],
    link: {
      label: { es: 'Ver el material del curso', en: 'See the course material' },
      href: 'https://bryangmz.github.io/database-systems-1/',
    },
  },
];

/** Comunidad: eventos y organizaciones. */
export const community: Activity[] = [
  {
    title: { es: 'Voluntario en DevFest Xela', en: 'Volunteer at DevFest Xela' },
    org: { es: 'GDG Xela, Quetzaltenango', en: 'GDG Xela, Quetzaltenango' },
    period: { es: 'Desde 2024', en: 'Since 2024' },
    points: [
      {
        es: 'Conferencia anual de tecnología del Google Developer Group de Quetzaltenango, con charlas, talleres y conferencias para la comunidad de desarrolladores.',
        en: 'The yearly tech conference of the Quetzaltenango Google Developer Group, with talks, workshops and keynotes for the local developer community.',
      },
      {
        es: 'Apoyo en el registro de asistentes, la logística, la atención a los speakers y los talleres.',
        en: 'I help with attendee registration, logistics, supporting speakers and running workshops.',
      },
    ],
    link: {
      label: { es: 'GDG Xela', en: 'GDG Xela' },
      href: 'https://gdg.community.dev/gdg-xela/',
    },
  },
  {
    title: { es: 'Representante de quinto año en el CICS', en: 'Fifth-year representative, CICS' },
    org: {
      es: 'Comité de Ingeniería en Ciencias y Sistemas, CUNOC',
      en: 'Computer Science and Systems Engineering Committee, CUNOC',
    },
    period: { es: 'Septiembre 2022 – febrero 2024', en: 'September 2022 – February 2024' },
    points: [
      {
        es: 'Encargado de relaciones públicas y, después, de actividades sociales.',
        en: 'In charge of public relations and, later, of social events.',
      },
      {
        es: 'Apoyé en el desarrollo del portal de la asociación para los estudiantes de ingeniería.',
        en: 'I helped build the association’s portal for engineering students.',
      },
    ],
    link: {
      label: { es: 'cics.cunoc.edu.gt', en: 'cics.cunoc.edu.gt' },
      href: 'https://cics.cunoc.edu.gt/',
    },
  },
];
