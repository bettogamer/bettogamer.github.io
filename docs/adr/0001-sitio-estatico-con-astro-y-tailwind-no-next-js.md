# 0001 - Sitio estático con Astro y Tailwind, no Next.js

Decided: 2026-12-24 · owner · docs/plan/plan-sitio-personal.md, D5


El sitio es contenido casi todo estático (portada, CV, proyectos, escritos) y toma como referencia
poteto.fyi, que está hecho con Astro y Tailwind 4. Se construye con Astro 7, Tailwind 4 y
TypeScript, con salida estática y sin servidor, porque Astro genera HTML estático por defecto, trae
colecciones de contenido en Markdown y rutas por idioma, y era el framework con la satisfacción más
alta (94 % en State of JS 2025) cuando se decidió.

## Opciones consideradas

- **Next.js 16**: el más usado y el que el dueño ya conoce por Pronóstico Mundial 2026. Se descartó
  por ser demasiado para un sitio de contenido, con satisfacción en caída (55 %) y parches de
  seguridad mensuales que seguir.
- **SvelteKit 3**: encaja, pero con un ecosistema más pequeño y sin relación con la experiencia del
  dueño en React.

## Consecuencias

- Astro pertenece a Cloudflare desde enero de 2026 y sacó dos versiones mayores ese año: hay que
  contar con trabajo de actualización.
- La carpeta `dist/` es HTML estático: cambiar de alojamiento no obliga a cambiar de framework.
