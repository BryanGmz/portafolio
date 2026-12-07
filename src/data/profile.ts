import type { Profile } from './types';

export const profile: Profile = {
  name: 'Bryan Gómez',
  fullName: 'Bryan René Gómez Gómez',
  role: {
    es: 'Desarrollador fullstack con foco en backend',
    en: 'Fullstack developer focused on backend',
  },
  focus: ['NestJS', 'Node.js', 'TypeScript', 'PostgreSQL'],
  credentials: [
    { es: 'Ingeniero en Ciencias y Sistemas', en: 'Computer Science and Systems Engineer' },
    { es: 'Catedrático en el CUNOC', en: 'Lecturer at CUNOC' },
  ],
  location: {
    es: 'Totonicapán, Guatemala',
    en: 'Totonicapán, Guatemala',
  },
  intro: {
    es: 'Construyo backends con NestJS y Java: microservicios, APIs y las bases de datos que hay detrás. Hoy trabajo en Geducar, una plataforma para colegios, y doy el curso de Bases de Datos 1 en el CUNOC. Antes desarrollé con .NET para el sector bancario.',
    en: 'I build backends with NestJS and Java: microservices, APIs and the databases behind them. Today I work on Geducar, a platform for schools, and teach Database Systems 1 at CUNOC. Before that I built .NET applications for the banking sector.',
  },
  photo: 'profile.jpg',
  email: 'brgg13@gmail.com',
  phone: '+502 4843-8764',
  linkedin: 'https://www.linkedin.com/in/brgg13/',
  github: 'https://github.com/BryanGmz',
  cv: true,
};
