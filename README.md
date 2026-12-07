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
│   ├── community.ts     Eventos y asociaciones
│   ├── background.ts    Herramientas, estudios, certificaciones e idiomas
│   ├── cv.ts            Nombres de los PDF y títulos de secciones del CV
│   └── types.ts         Tipos que validan el contenido
├── i18n/ui.ts       Textos de la interfaz (botones, títulos) en los dos idiomas
├── components/      Secciones de la página (solo diseño, sin contenido fijo)
├── layouts/         Estructura HTML, metadatos y tema
├── styles/          Colores, tipografía y estilos compartidos
├── assets/photos/   Foto de perfil
└── pages/           Rutas: / y /en/ (sitio), /cv/ y /en/cv/ (CV)
scripts/
└── build-cv.mjs     Convierte las páginas del CV en PDF al publicar
```

El contenido y el diseño están separados: para agregar un proyecto o un trabajo solo editas un archivo de `src/data/`, sin tocar los componentes.

## Tareas comunes

**Cambiar la foto.** Guarda la nueva foto en `src/assets/photos/` (jpg, png o webp, idealmente cuadrada y de al menos 400 × 400 px). Después cambia el nombre en `src/data/profile.ts`:

```ts
photo: 'mi-foto-nueva.jpg',
```

Si pones `photo: null`, el sitio muestra tus iniciales en lugar de una foto.

**Agregar un proyecto.** En `src/data/projects.ts`, copia un bloque de `featured` y cambia los datos. El orden del archivo es el orden en la página. Si fue en equipo, pon `team: true` y explica tu parte en `myPart`.

**Agregar un trabajo o un curso.** En `src/data/experience.ts`, copia un bloque y cambia los datos. La docencia está ahí como un trabajo más: para un curso nuevo, agrega una línea a sus logros.

**Agregar un evento o asociación.** En `src/data/community.ts`, copia un bloque y cambia los datos.

**El CV.** No hay que actualizarlo a mano: al publicar, el CV en PDF (español e inglés) se genera con los mismos datos de `src/data/`, así que siempre coincide con el sitio. Puedes ver la versión web en `/cv/` y `/en/cv/`. Para cambiar cuántos proyectos entran, edita `cvProjects` en `src/components/CvDocument.astro`. El teléfono solo aparece en el CV; para quitarlo, pon `phone: null` en `profile.ts`. Para ocultar el botón, pon `cv: false`.

**Cambiar colores.** Están al inicio de `src/styles/global.css`, para el tema claro y el oscuro.

## Desarrollo local

Necesitas Node.js 22.

```bash
npm install
npm run dev       # http://localhost:4321/portafolio/
npm run build     # revisa tipos, genera dist/ y los PDF del CV
npm run preview   # sirve el resultado de build
```

## Publicación

El flujo `.github/workflows/deploy.yml` construye y publica el sitio en cada push a `main`. Se activa una sola vez en **Settings → Pages → Build and deployment → Source: GitHub Actions**.

Si más adelante usas un dominio propio, cambia `site` y `base` en `astro.config.mjs`.
