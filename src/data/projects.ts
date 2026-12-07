import type { Project } from './types';

/**
 * Proyectos destacados, en el orden en que se muestran.
 * Para agregar uno, copia un bloque y cambia los datos.
 */
export const featured: Project[] = [
  {
    slug: 'watchlist',
    name: 'Watchlist',
    year: '2026',
    team: false,
    summary: {
      es: 'Listas personales de anime, películas y series. Pegas tu lista como texto y la app encuentra cada título con su portada, año y géneros.',
      en: 'Personal lists of anime, movies and series. Paste your list as plain text and the app finds each title with its poster, year and genres.',
    },
    details: [
      {
        es: 'El frontend solo habla con /api. La lógica vive en servicios con puertos y adaptadores, así que la base de datos (Supabase o memoria) y los proveedores (AniList, TMDB o uno simulado) se cambian sin tocar los casos de uso.',
        en: 'The frontend only talks to /api. Logic lives in services behind ports and adapters, so the database (Supabase or in-memory) and providers (AniList, TMDB or a mock) can be swapped without touching the use cases.',
      },
      {
        es: 'Catálogo compartido: cada título se consulta una sola vez en AniList o TMDB y lo reutilizan todos los usuarios.',
        en: 'Shared catalog: each title is fetched once from AniList or TMDB and reused by every user.',
      },
      {
        es: 'Un importador que entiende listas escritas a mano, con notas y temporadas, muestra una vista previa y verifica que cada línea haya quedado registrada.',
        en: 'An importer that understands hand-written lists with notes and seasons, shows a preview and checks that every line was saved.',
      },
      {
        es: 'Cuentas con Supabase Auth, perfiles públicos o privados, y RLS activo en la base de datos. Los permisos se validan en los servicios, no en los controladores.',
        en: 'Accounts with Supabase Auth, public or private profiles, and RLS enabled. Permissions are checked in services, not controllers.',
      },
      {
        es: 'Pruebas con Vitest para el parser, la identificación de títulos y los permisos entre usuarios.',
        en: 'Vitest tests for the parser, title matching and per-user permissions.',
      },
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Supabase', 'PostgreSQL', 'TanStack Query', 'Zod', 'Tailwind CSS', 'Vitest', 'Vercel'],
    demo: 'https://watchlist-lake-sigma.vercel.app',
    code: 'https://github.com/BryanGmz/watchlist',
  },
  {
    slug: 'interpackage',
    name: { es: 'InterPackage, servicio de usuarios', en: 'InterPackage users service' },
    year: '2023',
    team: true,
    summary: {
      es: 'Microservicio de usuarios, roles y permisos para un sistema de paquetería, con eventos en Kafka y sesiones en Redis.',
      en: 'Users, roles and permissions microservice for a parcel delivery system, with Kafka events and Redis-backed sessions.',
    },
    myPart: {
      es: 'Separé el servicio en su propio repositorio y desarrollé controladores, servicios y la comunicación por eventos con Kafka, incluida la búsqueda de clientes por DPI. También trabajé en la configuración de Redis y en el Dockerfile.',
      en: 'I split the service into its own repository and built controllers, services and Kafka event messaging, including client lookup by national ID. I also worked on the Redis setup and the Dockerfile.',
    },
    details: [
      {
        es: 'Autenticación con Spring Security y JWT; los tokens se guardan en Redis.',
        en: 'Authentication with Spring Security and JWT; tokens are stored in Redis.',
      },
      {
        es: 'Despliegue con Jenkins y Docker Compose en un servidor propio.',
        en: 'Deployed with Jenkins and Docker Compose on a self-managed server.',
      },
    ],
    stack: ['Java', 'Spring Boot', 'Spring Security', 'JWT', 'Kafka', 'Redis', 'PostgreSQL', 'Docker', 'Jenkins'],
    code: 'https://github.com/BryanGmz/InterPackage-Users',
  },
  {
    slug: 'maya-express',
    name: 'Maya Express',
    year: '2023',
    team: true,
    summary: {
      es: 'Sistema para gestionar envíos de paquetes: sucursales, bodegas, viajes, costos y reportes.',
      en: 'A system to manage parcel shipping: branches, warehouses, trips, costs and reports.',
    },
    myPart: {
      es: 'Desarrollé los servicios y controladores de costos, envíos, bodegas y reportes, el módulo de decisiones y la validación de envíos al generar sus códigos QR.',
      en: 'I built the services and controllers for costs, shipments, warehouses and reports, the decision module, and shipment validation when generating QR codes.',
    },
    details: [
      {
        es: 'API REST documentada con OpenAPI y protegida con Spring Security y JWT.',
        en: 'REST API documented with OpenAPI and secured with Spring Security and JWT.',
      },
    ],
    stack: ['Java 17', 'Spring Boot 3', 'Spring Security', 'JWT', 'PostgreSQL', 'OpenAPI'],
    code: 'https://github.com/SergioCifuentes/maya-express',
  },
  {
    slug: 'db-tools',
    name: { es: 'Bases de Datos 1, herramientas de práctica', en: 'Database Systems 1 practice tools' },
    year: '2026',
    team: false,
    summary: {
      es: 'Herramientas interactivas que preparé para mis estudiantes de Sistemas de Bases de Datos 1 (CUNOC, USAC): álgebra relacional, normalización e inyección SQL, paso a paso.',
      en: 'Interactive tools I built for my Database Systems 1 students (CUNOC, USAC): relational algebra, normalization and SQL injection, step by step.',
    },
    details: [
      {
        es: 'Cada herramienta tiene pestañas con enlace propio, para compartir un ejercicio concreto.',
        en: 'Each tool has tabs with their own link, so a specific exercise can be shared.',
      },
      {
        es: 'El simulador de inyección SQL corre sobre una base de datos simulada en el navegador; no se conecta a ninguna base real.',
        en: 'The SQL injection simulator runs on a database simulated in the browser; it never connects to a real one.',
      },
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'GitHub Pages'],
    demo: 'https://bryangmz.github.io/database-systems-1/',
    code: 'https://github.com/BryanGmz/database-systems-1',
  },
];

/** Proyectos de la universidad, mostrados en una lista corta. */
export const earlier: Project[] = [
  {
    slug: 'horario',
    name: 'Horario Educativo',
    year: '2023',
    team: false,
    summary: {
      es: 'API que genera horarios de clase según las asignaciones, el horario de contratación de los docentes o sus calificaciones.',
      en: 'An API that builds class schedules from course assignments, teachers’ contracted hours or their qualifications.',
    },
    details: [],
    stack: ['Python', 'FastAPI', 'SQLAlchemy', 'PostgreSQL'],
    code: 'https://github.com/BryanGmz/HorarioEducativo-Backend',
  },
  {
    slug: 'inventory',
    name: 'Inventory',
    year: '2021',
    team: true,
    summary: {
      es: 'Inventario con roles de administrador, bodega y ventas. Hice los pedidos automáticos a proveedores cuando baja el stock, las listas de clientes y transacciones, y las pruebas unitarias.',
      en: 'Inventory system with admin, warehouse and sales roles. I built automatic supplier orders on low stock, client and transaction lists, and the unit tests.',
    },
    details: [],
    stack: ['Python', 'Django', 'PostgreSQL'],
    code: 'https://github.com/jmateo95/inventory',
  },
  {
    slug: 'portal-ventas',
    name: { es: 'Portal de Ventas', en: 'Sales Portal' },
    year: '2021',
    team: true,
    summary: {
      es: 'Tienda en línea con carrito, cobros y reportes. Hice el manejo de productos y proveedores, reportes y una red social interna para el personal.',
      en: 'Online store with cart, payments and reports. I built product and supplier management, reports and an internal social network for staff.',
    },
    details: [],
    stack: ['Python', 'Django'],
    code: 'https://github.com/jhonny212/portalventas',
  },
];
