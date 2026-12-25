# La portada completa: cifras, logros y proyectos

Spec: approved 2026-12-24 22:34 · criteria 71b9d0064a01
Landed: 2026-12-25 · https://github.com/bettogamer/bettogamer.github.io/pull/3
Phase: P3

Hoy la portada dice quién es Carlos Gomez y cómo escribirle, pero un reclutador que la abre no ve
nada de lo que ha hecho: para eso tendría que pedir el CV. Con este cambio la portada enseña, sin
salir de ella, dónde está y si está disponible, cuatro cifras de su carrera, los tres logros del CV
y tres proyectos que se pueden abrir.

## Criteria

<!-- bstack:criteria -->
| ID | Criterion | Proven by |
|---|---|---|
| C1 | Un reclutador abre `/` y ve, sobre el nombre, una etiqueta con un punto naranja y el texto "Cochabamba, Bolivia (UTC−4) · Available for remote roles in US time zones"; y bajo el resumen, dos botones: uno negro "See projects ↓" que baja a la sección "Projects" y uno blanco de borde fino "Get in touch" que baja a "Contact". En el computador (1440 px) van en una fila; en el teléfono (390 px), uno debajo de otro y la etiqueta se parte en dos líneas sin salirse | walk |
| C2 | Bajo los botones, todavía sobre la cuadrícula, el visitante ve cuatro tarjetas blancas de borde fino y esquinas de 16 px, cuatro en fila en el computador y de dos en dos en el teléfono, cada una con un rótulo en monoespaciada, una cifra grande y una línea apagada: "Software" · "20+ years" · "Since 2005, from Java to native mobile"; "iOS" · "16 years" · "From Objective-C in 2010 to SwiftUI"; "App Store" · "4.8/5 rating" · "The smart-home apps where Modes shipped"; "GitHub" · "5 public projects" · "bstack · taintlint · weave · craft · QuantumDungeonTools". Las tarjetas no son enlaces y el teclado no se detiene en ellas | walk |
| C3 | Debajo, bajo el título "Highlights", el visitante ve tres tarjetas, en fila en el computador y una debajo de otra en el teléfono, con los tres logros del CV palabra por palabra: el título en negrita ("Ships the same features on two platforms", "Built and shipped a white-label SDK", "Brings AI into the development process itself") y debajo su texto en el tono apagado | walk |
| C4 | Debajo, bajo el título "Projects", el visitante ve tres tarjetas, en fila en el computador y una debajo de otra en el teléfono: "bstack", "taintlint" y "weave", cada una con su descripción y una línea de tecnologías en monoespaciada. bstack: "A development process for Claude Code, packaged as a plugin. A rule you keep repeating stops being prose and becomes a check that enforces itself." · "JavaScript · Node · Claude Code". taintlint: "Static analysis for World of Warcraft addon Lua, published on npm and as a reusable GitHub Action. Catches a class of runtime errors that otherwise only surface mid-combat." · "TypeScript · Node · Lua". weave: "Fine-grained signal reactivity in pure Lua 5.1, in the style of SolidJS and Fusion, with 192 headless tests and a documented stable API." · "Lua". Cada tarjeta entera es un enlace que abre `https://github.com/bettogamer/bstack`, `.../taintlint` o `.../weave`, y las tres direcciones responden. Al pasar el ratón el borde se oscurece, como en las tarjetas de contacto | walk |
| C5 | La navegación de la cabecera, el menú del teléfono y la columna "Site" del pie muestran "Home", "Projects" y "Contact", en ese orden. "Projects" y los dos botones de C1, con el ratón o solo con el teclado, bajan hasta el título de su sección sin que la cabecera lo tape; en el teléfono, elegir "Projects" cierra el menú. Se ve siempre qué enlace o botón tiene el foco | walk |
| C6 | La página se lee en este orden: etiqueta, nombre, titular, resumen, botones, cifras, "Highlights", "Projects", "Contact" y el pie. A 1440 y a 390 px nada se corta ni obliga a desplazarse hacia los lados, nada se anima y no se descarga ninguna fuente; el nombre, el titular, el resumen, las tarjetas de contacto y el pie siguen como en P2 | walk |

## Out

<!-- bstack:out -->
- Pronóstico Mundial 2026 entre los destacados: su dirección pública responde 404 (el despliegue ya no existe en Vercel); entra cuando vuelva a estar en línea, en P5 o en un cambio propio.
- SimonCloud, craft, QuantumDungeonTools y los demás proyectos con su tarjeta: P5, la página de proyectos.
- Un enlace "ver todos los proyectos" y un botón para el CV: P5 y P4, cuando existan esas páginas.
- Habilidades, experiencia y educación: P4.
- La clínica interactiva: P10.
- La cuenta de X: el plan (D10) no la enlaza y este cambio no la muestra.
- El enlace al paquete de npm de taintlint y a CurseForge: P5; aquí cada tarjeta lleva un solo enlace.
- La descripción del repositorio de bstack en GitHub todavía dice "for World of Warcraft addons" y su README ya no: lo corrige el dueño en GitHub, no este cambio.
- El CV dice que craft tiene 16 componentes y su README dice 29: se corrige en el repositorio CV; aquí craft solo se nombra.

## Decisions

<!-- bstack:decisions -->
| ID | Decision | Answer | By | Criteria |
|---|---|---|---|---|
| D1 | Qué cifras van en las tarjetas | Cuatro, como la referencia: 20+ años en software, 16 en iOS, 4.8/5 en App Store y 5 proyectos, 2026-12-24. El 4.8 se comprobó ese día: la App Store de EE. UU. da 4.76 con 1.997 valoraciones | owner | C2 |
| D2 | Qué proyectos van destacados | bstack, taintlint y weave: los tres abren hoy en GitHub, 2026-12-24 | owner | C4 |
| D3 | Si la portada dice la ciudad y la disponibilidad | Sí, en una etiqueta sobre el nombre, con el texto literal del CV, 2026-12-24 | owner | C1 |
| D4 | Si hay botones bajo el resumen | Sí: "See projects ↓" y "Get in touch", que bajan dentro de la portada, 2026-12-24 | owner | C1, C5 |
| D5 | Cómo se llama la quinta cifra | "5 public projects", no "open source": taintlint, weave y craft llevan licencia MIT, pero bstack y QuantumDungeonTools son públicos con todos los derechos reservados. Cuenta los repositorios públicos propios con código, sin el del sitio, y la tarjeta los nombra para que la cifra se pueda comprobar | agent | C2 |
| D6 | Textos de las tarjetas de cifras | Rótulos y líneas cortas en inglés, sacados de frases del CV; "Since 2005" es el año del primer puesto del CV | agent | C2 |
| D7 | Si la navegación gana una entrada | Sí, "Projects", entre "Home" y "Contact": es a donde lleva el botón principal. "Highlights" no entra: se ve al bajar | agent | C5 |
| D8 | De dónde sale el texto de cada proyecto | taintlint y weave, del CV, acortados; bstack no está en el CV y toma el comienzo de su README público. Ninguna tarjeta dice "open source": bstack no lo es (D5) | agent | C4 |
| D9 | Cómo abren los enlaces de los proyectos | En la misma pestaña, como los demás enlaces externos (D11 de P2); el nombre lleva "↗" | agent | C4 |
| D10 | Uso del color de acento | Solo el punto de la etiqueta, `#c2410c`, como la referencia; ningún texto va en naranja | agent | C1 |
| D11 | Dónde viven los datos nuevos | Cifras, logros y proyectos, cada lista una sola vez en `src/data/` (`data-shape-first`); la página los recorre | agent | internal |
| D12 | Anchos a los que cambian las filas | Cifras: dos columnas hasta 1024 px y cuatro desde ahí; logros y proyectos: una columna hasta 1024 px y tres desde ahí, como las tarjetas de contacto (D15 de P2) | agent | C2, C3, C4 |
| D13 | Forma de los datos de los proyectos | `src/data/projects.ts`: el tipo `Project` extiende `SiteLink` con `description` y `technologies`, y la lista se llama `featuredProjects`. Las tecnologías van en una sola cadena con " · ", no en una lista; cada dirección se arma desde `gitHubLink.href`. Por `data-shape-first`: sin ella los textos quedarían en la página | agent | C4 |
| D14 | Forma de la tarjeta de proyecto | `src/components/ProjectCard.astro`: el nombre es un `h3` (las de contacto usan `span`), la descripción en `text-sm` y las tecnologías en `font-mono text-xs`, alineadas al fondo para que queden a la misma altura en la fila. "↗" lleva `aria-hidden`, como en los demás enlaces. La sección lleva `id="projects"`, como `id="contact"` | agent | C4 |
| D15 | Las pruebas de navegador que ya existían | `home.spec.ts` suma las tres tarjetas a su instantánea de `main` y al orden del tabulador; en las dos pruebas la tarjeta de contacto se busca con `/^GitHub/`, porque el texto de taintlint contiene "GitHub" | agent | C4 |
| D16 | Cómo entra "Projects" en la navegación | Una entrada en `navigationLinks` (`src/data/links.ts`), `/#projects`, como `/#contact`: la cabecera, el menú del teléfono y el pie leen esa lista. La prueba de navegación que ya existía recorre las dos secciones en un bucle, sin una prueba nueva | agent | C5 |
| D17 | Aspecto de la etiqueta y de los botones | Medido en la referencia el 2026-12-24: etiqueta en monoespaciada de 12 px con un punto de 8 px; botones con esquinas de 12 px, del ancho de su texto también en el teléfono, y el blanco con el borde fuerte (`line-strong`). La etiqueta lleva esquinas de 16 px para que quepan dos líneas. Al pasar el ratón el negro se aclara al 85 % y el borde del blanco se oscurece. Los botones se ponen en fila desde 640 px | agent | C1 |
| D18 | Dónde viven los textos de la etiqueta y de los botones | En `index.astro`, como el resumen: solo la portada los usa. Los botones son enlaces escritos en la página, sin un componente; apuntan a `#projects` y `#contact`, y la navegación a `/#projects`. "↓" lleva `aria-hidden`: el botón se llama "See projects" | agent | C1, C5 |
| D19 | Qué parte de la cifra va en grande | Solo el número ("20+", "16", "4.8/5", "5"): 24 px en el teléfono y 30 px desde 640 px, en negrita. La unidad ("years", "rating", "public projects") va al lado, en 12 px y apagada, como en la referencia: "5 public projects" entero en grande no cabría en una línea de media columna del teléfono | agent | C2 |
| D20 | Medidas de las tarjetas de cifras | De la referencia, medidas el 2026-12-24: rótulo y línea en 12 px, relleno de 16 px (20 desde 640 px), separación de 12 px (16 desde 640 px). El espacio sobre las tarjetas, 40 px (48 desde 640 px), no se midió. Rótulo y línea usan el tono `muted`; la referencia usa un gris más claro que el plan no tiene. Una palabra larga se parte dentro de su tarjeta: a 320 px "QuantumDungeonTools" se salía | agent | C2 |
| D21 | Forma de los datos de las cifras | `src/data/stats.ts`: el tipo `Stat` (`label`, `value`, `unit`, `detail`, todos texto) y la lista `careerStats`; la tarjeta es `src/components/StatCard.astro` y las cuatro van en una lista sin título. Por `data-shape-first`, número y unidad son campos separados. El "5" y los nombres de la tarjeta de GitHub están escritos a mano, sin relación con `featuredProjects` | agent | C2 |
| D22 | Forma de los logros | `src/data/highlights.ts`: el tipo `Highlight` (`title`, `description`) y la lista `careerHighlights`, por `data-shape-first`; la tarjeta es `src/components/HighlightCard.astro`, con las medidas de la de proyecto, sin cambio al pasar el ratón porque no es un enlace, y su título es un `h3` en `font-bold`. El punto que el CV pone tras cada título no va, como lo cita C3. La sección no lleva `id`: nada enlaza a ella (D7) | agent | C3 |
| D23 | Qué quiere decir que el pie sigue como en P2 | Que solo cambia por el enlace "Projects" que pide C5, que lo hace 24 px más alto. C6 no pidió código: las rebanadas anteriores ya lo cumplían y se comprobó comparando la página con la de `main` | agent | C6 |
| D24 | Qué cubre la prueba de navegador de esta fase | `tests/browser/full-home.spec.ts`, a 390 y 1440 px: "See projects" con el ratón y "Get in touch" con el teclado bajan hasta su título sin que la cabecera lo tape, y la tarjeta de bstack abre su dirección en la misma pestaña. GitHub se sustituye por una página de prueba: no usa la red ni prueba que las direcciones reales respondan. Solo abre bstack; `home.spec.ts` fija las tres direcciones | agent | internal |
