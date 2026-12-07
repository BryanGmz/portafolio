import type { Job } from './types';

export const jobs: Job[] = [
  {
    company: 'Tu Chance.NET',
    role: {
      es: 'Desarrollador fullstack, backend y arquitectura',
      en: 'Fullstack developer, backend and architecture',
    },
    period: { es: 'Abril 2024 – hoy', en: 'April 2024 – present' },
    place: { es: 'remoto', en: 'remote' },
    summary: {
      es: 'Trabajo sobre todo en Geducar, una plataforma para colegios. Me enfoco en el backend y el diseño de su arquitectura, y también desarrollo el frontend web y móvil.',
      en: 'Most of my work is on Geducar, a platform for schools. I focus on the backend and its architecture, and also build the web and mobile frontend.',
    },
    highlights: [
      {
        es: 'Desarrollo servicios en NestJS y TypeScript dentro de una arquitectura de microservicios con balanceadores de carga.',
        en: 'I build NestJS and TypeScript services in a microservices architecture behind load balancers.',
      },
      {
        es: 'Desde septiembre de 2026 migro módulos de PHP/Laravel a NestJS, usando OpenSpec para definir cada módulo antes de escribirlo.',
        en: 'Since September 2026 I have been migrating PHP/Laravel modules to NestJS, using OpenSpec to specify each module before writing it.',
      },
      {
        es: 'Trabajo con autenticación OAuth y JWT, y con colas para los procesos en segundo plano.',
        en: 'I work with OAuth and JWT authentication, and with queues for background processing.',
      },
      {
        es: 'Uso PostgreSQL, MySQL, MongoDB, Redis y Meilisearch según lo que necesita cada servicio.',
        en: 'I use PostgreSQL, MySQL, MongoDB, Redis and Meilisearch depending on what each service needs.',
      },
      {
        es: 'Desarrollo las apps web y móvil con Angular e Ionic, y mantengo el código PHP que sigue en producción.',
        en: 'I build the web and mobile apps with Angular and Ionic, and maintain the PHP code still in production.',
      },
      {
        es: 'Coordino con el Project Manager y el equipo los requerimientos de cada proyecto, entrego reportes de avance y cumplo los plazos acordados.',
        en: 'I work with the Project Manager and the team on each project’s requirements, report progress regularly and meet agreed deadlines.',
      },
      {
        es: 'Mis primeros seis meses en la empresa trabajé con .NET Core y C#.',
        en: 'During my first six months I worked with .NET Core and C#.',
      },
    ],
    stack: ['NestJS', 'TypeScript', 'Angular', 'Ionic', 'PHP/Laravel', 'PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Meilisearch', '.NET Core'],
  },
  {
    company: 'CUNOC, USAC',
    role: { es: 'Catedrático', en: 'Lecturer' },
    period: { es: '2026 – hoy', en: '2026 – present' },
    place: { es: 'Quetzaltenango', en: 'Quetzaltenango' },
    summary: {
      es: 'Doy clases en la carrera de Ingeniería en Ciencias y Sistemas del Centro Universitario de Occidente. Hoy imparto Sistemas de Bases de Datos 1.',
      en: 'I teach in the Computer Science and Systems Engineering program at Centro Universitario de Occidente. I currently teach Database Systems 1.',
    },
    highlights: [
      {
        es: 'Doy las clases magistrales y los laboratorios del curso.',
        en: 'I teach the course lectures and its labs.',
      },
      {
        es: 'Diseño las prácticas y los proyectos de laboratorio, y los califico.',
        en: 'I design the lab assignments and projects, and grade them.',
      },
      {
        es: 'Preparo el material del curso, incluidas herramientas interactivas para practicar álgebra relacional, normalización y seguridad en bases de datos.',
        en: 'I prepare the course material, including interactive tools to practice relational algebra, normalization and database security.',
      },
    ],
    stack: [],
    link: {
      label: { es: 'Ver el material del curso', en: 'See the course material' },
      href: 'https://bryangmz.github.io/database-systems-1/',
    },
  },
  {
    company: 'Canella S.A.',
    role: {
      es: 'Analista programador y desarrollador de software',
      en: 'Programmer analyst and software developer',
    },
    period: { es: 'Julio 2022 – abril 2024', en: 'July 2022 – April 2024' },
    place: { es: 'remoto', en: 'remote' },
    summary: {
      es: 'Desarrollé aplicaciones web para Banco Industrial, cliente de Canella, en un equipo que trabajaba con Scrum.',
      en: 'I built web applications for Banco Industrial, a Canella client, in a team that worked with Scrum.',
    },
    highlights: [
      {
        es: 'Aplicaciones web con C# y .NET Core.',
        en: 'Web applications with C# and .NET Core.',
      },
      {
        es: 'APIs REST para comunicar los componentes de sus sistemas.',
        en: 'REST APIs to connect the components of their systems.',
      },
      {
        es: 'Consultas y modelos de datos en SQL Server.',
        en: 'Queries and data models in SQL Server.',
      },
      {
        es: 'Refactorización de código heredado en Visual Basic para mejorar su calidad y mantenibilidad.',
        en: 'Refactoring legacy Visual Basic code to improve its quality and maintainability.',
      },
      {
        es: 'Levantamiento de requerimientos con el equipo para diseñar soluciones escalables.',
        en: 'Gathering requirements with the team to design scalable solutions.',
      },
    ],
    stack: ['C#', '.NET Core', 'SQL Server', 'Visual Basic', 'REST'],
  },
];
