import type { Text } from './types';

export interface Activity {
  title: Text;
  org: Text;
  period: Text;
  /** Qué hiciste, en pocas líneas. */
  points: Text[];
  link?: { label: Text; href: string };
}

/** Comunidad: eventos y organizaciones. Para agregar una, copia un bloque. */
export const community: Activity[] = [
  {
    title: { es: 'Voluntario en DevFest Xela', en: 'Volunteer at DevFest Xela' },
    org: { es: 'GDG Xela, Quetzaltenango', en: 'GDG Xela, Quetzaltenango' },
    period: { es: '2024 – hoy', en: '2024 – present' },
    points: [
      {
        es: 'DevFest Xela es la conferencia anual de tecnología del Google Developer Group de Quetzaltenango, con charlas, talleres y conferencias para la comunidad de desarrolladores de la región.',
        en: 'DevFest Xela is the yearly tech conference of the Quetzaltenango Google Developer Group, with talks, workshops and keynotes for the region’s developer community.',
      },
      {
        es: 'Apoyo en el registro de asistentes y en la logística del evento.',
        en: 'I help with attendee registration and event logistics.',
      },
      {
        es: 'Acompaño a los speakers durante el evento y apoyo en los talleres.',
        en: 'I look after the speakers during the event and help run the workshops.',
      },
    ],
    link: {
      label: { es: 'Conocer GDG Xela', en: 'About GDG Xela' },
      href: 'https://gdg.community.dev/gdg-xela/',
    },
  },
  {
    title: { es: 'Representante de quinto año', en: 'Fifth-year representative' },
    org: {
      es: 'Comité de Ingeniería en Ciencias y Sistemas (CICS), CUNOC',
      en: 'Computer Science and Systems Engineering Committee (CICS), CUNOC',
    },
    period: { es: 'Septiembre 2022 – febrero 2024', en: 'September 2022 – February 2024' },
    points: [
      {
        es: 'Formé parte del comité desde que se conformó por elecciones en septiembre de 2022, representando a los estudiantes de quinto año.',
        en: 'I joined the committee when it was elected in September 2022, representing fifth-year students.',
      },
      {
        es: 'Fui encargado de relaciones públicas y después de actividades sociales, en ambos casos junto con otro compañero.',
        en: 'I was in charge of public relations and later of social events, each time alongside another member.',
      },
      {
        es: 'Apoyé en el desarrollo de CICS App, el portal del comité para los estudiantes de ingeniería.',
        en: 'I helped build CICS App, the committee’s portal for engineering students.',
      },
    ],
    link: {
      label: { es: 'Ver CICS App', en: 'See CICS App' },
      href: 'https://cics.cunoc.edu.gt/',
    },
  },
];
