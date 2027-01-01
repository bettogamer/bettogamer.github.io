# Plan - Sitio personal

Objetivo: que cualquiera pueda abrir `https://bettogamer.github.io` y ver quién es Carlos (Betto)
Gomez, qué ha construido y cómo trabaja: primero un portafolio para reclutadores y empresas, después
el manual de su método (bstack, escritos) para la comunidad dev. El aspecto sigue de cerca a
`https://poteto.fyi/`, la referencia que eligió el dueño.

## Referencia

Lo que se midió de poteto.fyi el 2026-12-24 y que este plan reproduce con código y textos propios
(no se copian sus archivos ni su contenido):

- Astro con salida estática, Tailwind 4.3.5, unos 4 KB de JavaScript propio (pestañas, menú móvil,
  copiar al portapapeles).
- Fondo `#faf8f4`, superficie `#fff`, superficie secundaria `#f3efe8`, tinta `#171614`, texto
  apagado `#57534e`, borde `#e5dfd5`, borde fuerte `#d6cec2`, acento `#c2410c`, acento al pasar
  `#9a3412`, acento suave `#fff7ed`.
- Títulos en serif, cuerpo en fuentes del sistema, monoespaciada para código; ninguna fuente web.
- Cabecera fija con navegación, contadores y un enlace externo en la esquina; portada con
  cuadrícula tenue de 36 px y tarjetas de cifras; tarjetas blancas de borde fino y radio 16 px;
  páginas de listado con buscador y filtros; páginas de artículo con índice lateral; pie con mapa
  del sitio.
- Sin modo oscuro y sin animaciones.

## Decisiones

<!-- bstack:decisions -->
| # | Decisión | Quién decide | Respuesta |
|---|----------|--------------|-----------|
| D1 | Qué tipo de sitio es | owner | Portafolio primero; el manual del método en fases posteriores del mismo plan, 2026-12-24 |
| D2 | Idiomas | owner | Inglés en la raíz; español en `/es/` en una fase posterior, 2026-12-24 |
| D3 | Para quién es | owner | Reclutadores y empresas, y comunidad dev; sin oferta freelance, 2026-12-24 |
| D4 | Dónde se aloja mientras es gratis | owner | GitHub Pages en `bettogamer.github.io`, 2026-12-24 |
| D5 | Framework | owner | Astro 7 + Tailwind 4 + TypeScript, salida estática, 2026-12-24 (ADR-0001) |
| D6 | Visibilidad del repositorio | owner | Público, llamado `bettogamer.github.io`; el repositorio CV sigue privado, 2026-12-24 |
| D7 | Qué tan cerca del aspecto de poteto.fyi | owner | Lo más parecido posible, 2026-12-24 |
| D8 | Datos de contacto públicos | owner | Correo, LinkedIn y GitHub; sin teléfono, 2026-12-24 |
| D9 | Foto en la portada | owner | Sin foto, como poteto, 2026-12-24 |
| D10 | Enlace de la esquina de la cabecera | owner | LinkedIn; la cuenta de X no se enlaza, 2026-12-24 |
| D11 | Gestor de paquetes | agent | npm: ya está instalado, un solo paquete y sin pasos extra en GitHub Actions, 2026-12-24 |
| D12 | Cadena de checks | agent | `astro check`, Prettier con su plugin de Astro y `astro build`; Biome descartado porque su soporte de `.astro` sigue experimental, 2026-12-24 |
| D13 | De dónde sale el contenido | agent | Se copia a mano desde `cv/CV.md` del repositorio CV en cada fase; el sitio no lee ese repositorio, 2026-12-24 |

## Fuera de alcance

- Dominio propio: se decide cuando el sitio esté maduro.
- Modo oscuro y animaciones: la referencia no los tiene.
- Analítica de visitas.
- Formulario de contacto: solo un enlace de correo.
- Traducción al español de las páginas del manual.
- Las secciones de poteto.fyi sin equivalente propio: entrevistas, glosario, fuentes, cifras.
- Vistas previas por pull request: GitHub Pages no las da.
- Publicar cualquier cosa del repositorio CV que no sea el contenido del currículum
  (postulaciones, perfiles, criterios).

## Fases

Las fases de P7 en adelante están en `docs/plan/plan-sitio-del-trabajo.md`: el 2027-01-01 el dueño
cambió el enfoque del sitio (D14 de ese plan reemplaza a D1 y D3) y las cuatro fases que quedaban
planeadas aquí se volvieron a cortar allí.

Signed: 2026-12-24

<!-- bstack:phases -->
| ID | Fase | Estado | Qué se ve |
|----|------|--------|-----------|
| P1 | Portada mínima publicada | verified | `https://bettogamer.github.io` abre con nombre, titular, resumen y enlaces de contacto; un push a `main` la republica |
| P2 | Aspecto poteto | verified | Cabecera con navegación y enlace de LinkedIn, menú móvil, portada con cuadrícula y pie, en escritorio y móvil, lado a lado con la referencia |
| P3 | Portada completa | verified | Tarjetas de cifras, los tres logros del CV y los proyectos destacados en la portada |
| P4 | Página de CV | verified | `/cv` con resumen, habilidades, experiencia y educación, y un botón que descarga el PDF |
| P5 | Página de proyectos | verified | `/projects` con una tarjeta por proyecto y un filtro por tipo que oculta las demás |
| P6 | Compartir y buscadores | verified | Al pegar la URL en el inspector de publicaciones de LinkedIn sale la tarjeta con imagen; `/sitemap-index.xml` lista todas las páginas |

<!-- bstack:verdicts -->
| Fecha | Fase | Cliente | Veredicto | Commit |
|-------|------|---------|-----------|--------|
| 2026-12-24 | P1 | https://bettogamer.github.io (62df005); navegador no indicado | pass | 62df005 |
| 2026-12-24 | P2 | https://bettogamer.github.io (81b13c1); navegador no indicado | pass | 81b13c1 |
| 2026-12-24 | P3 | https://bettogamer.github.io (fa657a2), Chrome y su teléfono (modelo y navegador del teléfono no indicados) | pass | fa657a2 |
| 2026-12-25 | P4 | Google Chrome 159.0.8154.113 en macOS, todos los tamaños | pass | 4dc1a11 |
| 2026-12-25 | P5 | https://bettogamer.github.io/projects/, mirado por el dueño; no dijo en qué navegador ni dispositivo | pass | f5240d9 |
| 2027-01-01 | P6 | https://bettogamer.github.io (398a712), mirado por el dueño; no dijo en qué navegador ni dispositivo | pass | 398a712 |

## P1 - Portada mínima publicada

- Qué se ve: `https://bettogamer.github.io` abre con el nombre, el titular "Senior Mobile Engineer
  · iOS & Android", el resumen del CV y enlaces a correo, LinkedIn y GitHub. Un push a `main`
  republica el sitio sin pasos manuales.
- Dentro: el proyecto Astro con Tailwind y TypeScript, una página de portada con los colores base
  de la referencia, la configuración de idiomas con inglés en la raíz, la cadena de checks,
  `AGENTS.md`, el repositorio público `bettogamer.github.io` y su flujo de despliegue a Pages.
- Fuera: cabecera, navegación, pie, tarjetas, cualquier otra página.
- Incierto: si `astro check` funciona con TypeScript 7 o hay que fijar TypeScript 6; se mide al
  montar el proyecto.

## P2 - Aspecto poteto

- Qué se ve: la portada, puesta al lado de poteto.fyi, comparte cabecera fija con navegación y
  enlace de LinkedIn en la esquina, cuadrícula tenue en la portada, títulos en serif, tarjetas de
  borde fino y pie con mapa del sitio; en un móvil la navegación se pliega en un botón de menú.
- Dentro: los colores y medidas de la sección Referencia como tokens, la plantilla común de página,
  la cabecera, el menú móvil, el pie y la tarjeta editorial.
- Fuera: contenido nuevo de la portada, páginas nuevas (los enlaces de navegación a páginas que aún
  no existen no se muestran).
- Incierto: qué serif latina del sistema se acerca más a la de la referencia, que está pensada
  para chino; se decide comparando capturas.

## P3 - Portada completa

- Qué se ve: bajo el titular, tarjetas con cifras (años de experiencia, años en iOS, proyectos
  publicados), una sección con los tres logros del CV y otra con los proyectos destacados, cada uno
  con su enlace.
- Dentro: las secciones de la portada y los datos que las alimentan.
- Fuera: la página de proyectos, la página de CV, la clínica interactiva.
- Incierto: qué cifras y qué proyectos van en la portada; lo decide el dueño en la spec.

## P4 - Página de CV

- Qué se ve: `/cv` muestra resumen, habilidades técnicas, los siete puestos con fechas y logros,
  educación e idiomas; un botón descarga el currículum en PDF; la navegación enlaza a la página.
- Dentro: los datos del currículum en un archivo de contenido, la página, el PDF publicado.
- Fuera: la versión en español, un diseño propio para imprimir.
- Incierto: el PDF actual del repositorio CV lleva el teléfono y D8 lo deja fuera del sitio; el
  dueño decide si se genera una variante sin teléfono o se publica tal cual.

## P5 - Página de proyectos

- Qué se ve: `/projects` muestra una tarjeta por proyecto (Pronóstico Mundial 2026, SimonCloud,
  taintlint, weave, craft, bstack) con descripción, tecnologías y enlace; los botones de filtro por
  tipo dejan a la vista solo los de ese tipo.
- Dentro: la colección de proyectos, la página, el filtro.
- Fuera: una página propia por proyecto, buscador de texto.
- Incierto: qué proyectos privados se pueden nombrar y con qué detalle; lo decide el dueño en la
  spec.

## P6 - Compartir y buscadores

- Qué se ve: el inspector de publicaciones de LinkedIn muestra título, descripción e imagen al
  pegar la URL de cada página; `/sitemap-index.xml` lista todas las páginas; la pestaña del
  navegador muestra un icono propio.
- Dentro: metadatos por página, imagen para compartir, datos estructurados de persona, sitemap,
  `robots.txt`, icono.
- Fuera: RSS (llega con los artículos), analítica.
- Incierto: nada.
