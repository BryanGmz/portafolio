import type { ArchNode, Job } from './types';

export const jobs: Job[] = [
  {
    company: 'Tu Chance.NET',
    role: {
      es: 'Desarrollador fullstack, backend y arquitectura',
      en: 'Fullstack developer, backend and architecture',
    },
    period: { es: 'Abril 2024 – hoy', en: 'April 2024 – present' },
    place: { es: 'Remoto', en: 'Remote' },
    summary: {
      es: 'Trabajo sobre todo en Geducar, una plataforma para colegios. Diseño y desarrollo servicios del backend y también el frontend web y móvil.',
      en: 'Most of my work is on Geducar, a platform for schools. I design and build backend services, and also the web and mobile frontend.',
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
        es: 'Mis primeros seis meses en la empresa trabajé con .NET Core y C#.',
        en: 'During my first six months I worked with .NET Core and C#.',
      },
    ],
    stack: ['NestJS', 'TypeScript', 'Angular', 'Ionic', 'PHP/Laravel', 'PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Meilisearch', '.NET Core'],
  },
  {
    company: 'Canella S.A.',
    role: {
      es: 'Analista programador',
      en: 'Programmer analyst',
    },
    period: { es: 'Julio 2022 – abril 2024', en: 'July 2022 – April 2024' },
    place: { es: 'Remoto', en: 'Remote' },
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
        es: 'Refactorización de código heredado en Visual Basic.',
        en: 'Refactoring legacy Visual Basic code.',
      },
    ],
    stack: ['C#', '.NET Core', 'SQL Server', 'Visual Basic', 'REST'],
  },
];

/**
 * Nodos del diagrama de Geducar. Sin nombres internos ni código de la empresa:
 * solo las piezas y qué hago en cada una.
 */
export const geducarNodes: ArchNode[] = [
  {
    id: 'apps',
    label: { es: 'Apps web y móvil', en: 'Web and mobile apps' },
    tech: 'Angular, Ionic',
    body: {
      es: 'Lo que usan los colegios. Las desarrollo con Angular para la web e Ionic para el teléfono, sobre el mismo código.',
      en: 'What schools use. I build them with Angular for the web and Ionic for phones, on the same codebase.',
    },
  },
  {
    id: 'lb',
    label: { es: 'Balanceadores de carga', en: 'Load balancers' },
    tech: '',
    body: {
      es: 'Reparten las peticiones entre las instancias de cada servicio, así que ninguna se queda con toda la carga.',
      en: 'They spread requests across the instances of each service, so no single one takes all the load.',
    },
  },
  {
    id: 'auth',
    label: { es: 'Autenticación', en: 'Authentication' },
    tech: 'OAuth, JWT',
    body: {
      es: 'Inicio de sesión con OAuth y tokens JWT para proteger las APIs.',
      en: 'Sign-in with OAuth and JWT tokens to protect the APIs.',
    },
  },
  {
    id: 'services',
    label: { es: 'Microservicios', en: 'Microservices' },
    tech: 'NestJS, TypeScript',
    body: {
      es: 'Servicios separados por dominio. Aquí está la mayor parte de mi trabajo: diseñar su estructura, escribirlos y mantenerlos con principios SOLID y patrones de diseño.',
      en: 'Services split by domain. Most of my work is here: designing their structure, writing them and keeping them maintainable with SOLID principles and design patterns.',
    },
  },
  {
    id: 'queues',
    label: { es: 'Colas', en: 'Queues' },
    tech: '',
    body: {
      es: 'Los procesos pesados se ejecutan en segundo plano, y la aplicación sigue respondiendo mientras tanto.',
      en: 'Heavy processes run in the background, and the app keeps responding in the meantime.',
    },
  },
  {
    id: 'legacy',
    label: { es: 'Módulos en PHP', en: 'PHP modules' },
    tech: 'Laravel → NestJS',
    body: {
      es: 'Código heredado que sigue en producción. Lo mantengo y, desde septiembre de 2026, lo migro a NestJS módulo por módulo. Cada módulo se especifica primero con OpenSpec.',
      en: 'Legacy code still in production. I maintain it and, since September 2026, migrate it to NestJS one module at a time. Each module is specified first with OpenSpec.',
    },
  },
  {
    id: 'sql',
    label: { es: 'Bases relacionales', en: 'Relational databases' },
    tech: 'PostgreSQL, MySQL',
    body: {
      es: 'Los datos estructurados de la plataforma. MySQL viene sobre todo de los módulos en PHP.',
      en: 'The platform’s structured data. MySQL comes mostly from the PHP modules.',
    },
  },
  {
    id: 'docs',
    label: { es: 'Documentos', en: 'Documents' },
    tech: 'MongoDB',
    body: {
      es: 'Para los datos que no encajan bien en tablas.',
      en: 'For data that doesn’t fit well in tables.',
    },
  },
  {
    id: 'search',
    label: { es: 'Búsqueda y caché', en: 'Search and cache' },
    tech: 'Meilisearch, Redis',
    body: {
      es: 'Meilisearch para buscar texto rápido dentro de la plataforma, y Redis como caché.',
      en: 'Meilisearch for fast text search across the platform, and Redis as a cache.',
    },
  },
];
