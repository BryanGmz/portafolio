export type Lang = 'es' | 'en';

/** Texto en los dos idiomas del sitio. */
export type Text = Record<Lang, string>;

export interface Link {
  label: Text;
  href: string;
}

export interface Profile {
  name: string;
  fullName: string;
  role: Text;
  /** Tecnologías principales que acompañan al rol, como en el CV. */
  focus: string[];
  /** Títulos y cargos que se muestran debajo del rol. */
  credentials: Text[];
  location: Text;
  intro: Text;
  /**
   * Nombre del archivo dentro de src/assets/photos/.
   * Pon `null` para mostrar tus iniciales en lugar de una foto.
   */
  photo: string | null;
  email: string;
  /** Solo aparece en el CV privado (npm run cv:privado). `null` lo oculta también ahí. */
  phone: string | null;
  linkedin: string;
  github: string;
  /** true genera el CV en PDF (español e inglés) a partir de estos datos y muestra el botón. */
  cv: boolean;
}

export interface Job {
  company: string;
  role: Text;
  period: Text;
  place: Text;
  summary: Text;
  highlights: Text[];
  stack: string[];
  link?: { label: Text; href: string };
}

export interface Project {
  slug: string;
  name: string | Text;
  year: string;
  /** true si fue un trabajo en equipo; `myPart` explica qué hiciste tú. */
  team: boolean;
  summary: Text;
  myPart?: Text;
  details: Text[];
  stack: string[];
  demo?: string;
  code?: string;
}


/** Devuelve el texto en el idioma pedido; acepta texto fijo o bilingüe. */
export function tr(value: string | Text, lang: Lang): string {
  return typeof value === 'string' ? value : value[lang];
}
