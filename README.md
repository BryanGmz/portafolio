# Portafolio

Mi sitio personal: experiencia, proyectos y contacto, en español e inglés.

Sitio: https://bryangmz.github.io/portafolio/

Hecho con [Astro](https://astro.build) y TypeScript. Es un sitio estático: no necesita servidor ni base de datos, y se publica solo en GitHub Pages al subir cambios a `main`.

## Estructura

```
src/
├── data/            Todo el contenido del sitio (lo que normalmente vas a editar)
│   ├── profile.ts       Nombre, presentación, foto, correo, enlaces y CV
│   ├── experience.ts    Trabajos y el diagrama de Geducar
│   ├── projects.ts      Proyectos destacados y de la universidad
│   ├── community.ts     Docencia, eventos y asociaciones
│   ├── background.ts    Herramientas, estudios, certificaciones e idiomas
│   └── types.ts         Tipos que validan el contenido
├── i18n/ui.ts       Textos de la interfaz (botones, títulos) en los dos idiomas
├── components/      Secciones de la página (solo diseño, sin contenido fijo)
├── layouts/         Estructura HTML, metadatos y tema
├── styles/          Colores, tipografía y estilos compartidos
├── assets/photos/   Foto de perfil
└── pages/           Rutas: / (español) y /en/ (inglés)
public/
└── cv/              CV en PDF para descargar
```

El contenido y el diseño están separados: para agregar un proyecto o un trabajo solo editas un archivo de `src/data/`, sin tocar los componentes.

## Tareas comunes

**Cambiar la foto.** Guarda la nueva foto en `src/assets/photos/` (jpg, png o webp, idealmente cuadrada y de al menos 400 × 400 px). Después cambia el nombre en `src/data/profile.ts`:

```ts
photo: 'mi-foto-nueva.jpg',
```

Si pones `photo: null`, el sitio muestra tus iniciales en lugar de una foto.

**Agregar un proyecto.** En `src/data/projects.ts`, copia un bloque de `featured` y cambia los datos. El orden del archivo es el orden en la página. Si fue en equipo, pon `team: true` y explica tu parte en `myPart`.

**Agregar un curso, evento o asociación.** En `src/data/community.ts`, copia un bloque de `teaching` (cursos) o de `community` (eventos y asociaciones) y cambia los datos.

**Actualizar el CV.** Reemplaza `public/cv/Bryan-Gomez-CV.pdf` con el nuevo archivo (mismo nombre). Para ocultar el botón, pon `cv: null` en `profile.ts`.

**Cambiar colores.** Están al inicio de `src/styles/global.css`, para el tema claro y el oscuro.

## Desarrollo local

Necesitas Node.js 22.

```bash
npm install
npm run dev       # http://localhost:4321/portafolio/
npm run build     # revisa tipos y genera dist/
npm run preview   # sirve el resultado de build
```

## Publicación

El flujo `.github/workflows/deploy.yml` construye y publica el sitio en cada push a `main`. Se activa una sola vez en **Settings → Pages → Build and deployment → Source: GitHub Actions**.

Si más adelante usas un dominio propio, cambia `site` y `base` en `astro.config.mjs`.
