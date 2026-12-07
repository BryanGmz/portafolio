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
  linkedin: string;
  github: string;
  /** Ruta a un PDF dentro de public/. `null` oculta el botón. */
  cv: string | null;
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
