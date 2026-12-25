# El currículum completo en `/cv`, con su PDF

Spec: approved 2026-12-25 00:07 · criteria d943be200a2b
Landed: 2026-12-25 · https://github.com/bettogamer/bettogamer.github.io/pull/5
Phase: P4

Hoy un reclutador que quiere saber dónde ha trabajado Carlos Gomez, con qué y cuándo, no lo
encuentra en el sitio: la portada da el resumen, tres logros y tres proyectos, y para lo demás hay
que escribirle y pedir el currículum. Con este cambio el currículum entero se lee en `/cv`
(habilidades, los siete puestos con sus fechas y logros, estudios e idiomas), se llega a él desde
la cabecera y desde la portada, y un botón descarga el PDF de dos páginas, sin el teléfono.

## Criteria

<!-- bstack:criteria -->
| ID | Criterion | Proven by |
|---|---|---|
| C1 | Un reclutador abre `/cv` (la pestaña dice "CV · Carlos Gomez") y ve, sobre la cuadrícula tenue, el título "Curriculum vitae" en serif; debajo, en monoespaciada y tono apagado, "Carlos Gomez · Senior Mobile Engineer · iOS & Android"; el resumen del CV palabra por palabra, el mismo de la portada; un botón negro "Download PDF"; y cuatro enlaces blancos de borde fino, "Skills", "Experience", "Education" y "Languages", que con el ratón o solo con el teclado bajan hasta el título de su sección sin que la cabecera lo tape. En el computador (1440 px) el botón y los enlaces van en una fila; en el teléfono (390 px) el botón va arriba y los enlaces debajo, en las líneas que hagan falta, sin salirse | walk |
| C2 | El reclutador activa "Download PDF", con el ratón o solo con el teclado, y el navegador guarda `Carlos-Gomez-Senior-Mobile-Engineer-Resume.pdf` sin salir de `/cv`: el currículum corto, de 2 páginas tamaño carta, con `betto.gomez@icloud.com`, LinkedIn y GitHub en su cabecera. Quien copia la dirección del botón y la abre en otra pestaña recibe ese mismo archivo | walk |
| C3 | Bajo el título "Technical Skills" el visitante ve ocho grupos, en el orden del CV: "iOS & Apple platforms", "Android", "Architecture & practices", "Testing", "Networking & data", "Tooling & CI/CD", "AI-assisted development" y "Earlier experience", cada uno con su nombre en negrita y su lista palabra por palabra; en dos columnas en el computador y en una en el teléfono | walk |
| C4 | Bajo el título "Experience" el visitante ve siete tarjetas blancas de borde fino y esquinas de 16 px, una debajo de otra, en el orden del CV: "Full-Stack Engineer (contract)" · Small import and distribution company, Bolivia · "Nov 2026 – Present"; "Senior Mobile Engineer (iOS & Android)" · Krasamo Inc. (client: Brilliant, smart home) · "Sep 2025 – Sep 2026 · Remote"; "Senior iOS Developer" · Unosquare (client: Stitch Fix) · "Apr 2024 – Mar 2025 · Remote"; "Senior iOS Engineer" · SalsaMobi (client: Dosh, later acquired by Cardlytics) · "Nov 2019 – Apr 2024 · Remote (Austin, TX)"; "Senior Software Engineer" · Zékiri · "Nov 2017 – Nov 2019 · Cochabamba, Bolivia"; "Staff Software Engineer & Trainer" · Jalasoft · "Feb 2010 – Aug 2017 · Cochabamba, Bolivia"; "Software Engineer" · Kernel · "Oct 2005 – Sep 2009 · Cochabamba, Bolivia". Cada tarjeta lleva el puesto en negrita, la empresa, y las fechas y el lugar en monoespaciada (a la derecha del puesto en el computador, debajo en el teléfono); después todos sus logros de `CV.md` palabra por palabra, en una lista (1, 10, 6, 9, 4, 4 y 2: 36 en total), con las negritas del CV; y al final su línea "Stack" en monoespaciada: el primer puesto no tiene, y el de Krasamo tiene dos, "Stack (iOS)" y "Stack (Android)" | walk |
| C5 | Bajo el título "Education" el visitante ve los tres estudios con el texto del CV: "MSc, Software Product Development with Artificial Intelligence (in progress)" con su universidad, "2025 – 2027 (expected) · 6 of 15 modules completed, 97.5/100 average · currently in module 7" y el párrafo "Coursework to date"; "Bachelor's Degree (Licenciatura), Computer Science" con "Coursework 2001 – 2005 · Thesis defended and degree conferred 2009"; y "Diploma in Teaching in Higher Education: Competency-Based Methodology" con su universidad y "2016". Bajo "Languages": "Spanish — Native" y "English — Professional working proficiency (CEFR B2); six years working daily with US-based teams" | walk |
| C6 | En todas las páginas, la navegación de la cabecera, el menú del teléfono y la columna "Site" del pie muestran "Home", "CV", "Projects" y "Contact", en ese orden. "CV" abre `/cv`; allí "CV" va marcado en negro como página actual y "Home" no. Desde `/cv`, "Projects" y "Contact" llevan a su sección de la portada, y "Home" y el bloque "CG Carlos Gomez", al comienzo de la portada. En el teléfono, elegir "CV" abre la página con el menú cerrado. Se ve siempre qué enlace tiene el foco | walk |
| C7 | En la portada, entre "See projects ↓" y "Get in touch", el visitante ve un botón blanco de borde fino "View CV" que abre `/cv`, con el ratón o solo con el teclado. Los tres botones van en una fila en el computador y uno debajo de otro en el teléfono; el resto de la portada sigue como en P3 | walk |
| C8 | Ni la página `/cv` ni el PDF publicado contienen un número de teléfono ni un enlace `tel:`. Si el PDF que se copia al sitio lo trae, los checks fallan y nada se publica | integration |
| C9 | En `/cv`, a 1440 y a 390 px, nada se corta ni obliga a desplazarse hacia los lados: las líneas de "Stack" y las palabras largas se parten dentro de su tarjeta. Todo se recorre solo con el teclado, con el foco visible; nada se anima y no se descarga ninguna fuente; la cabecera y el pie son los de la portada | walk |

## Out

<!-- bstack:out -->
- La versión en español de la página y de su PDF: P7.
- Un diseño propio para imprimir la página: no está en ninguna fase del plan; quien quiere papel descarga el PDF.
- Los tres logros destacados y los proyectos del CV dentro de `/cv`: los logros ya están en la portada (P3); los proyectos son P5.
- El PDF extendido, de 3 páginas: no se publica; lo que trae de más ya se lee en la página.
- Datos de contacto dentro de `/cv`: siguen en las tarjetas "Contact" de la portada, adonde lleva la cabecera.
- El PDF extendido del CV, que no se publica, dice que craft tiene 16 componentes cuando su README dice 29: se corrige en el repositorio CV, por el dueño. El PDF publicado no nombra craft. El enlace de Pronóstico Mundial 2026, que responde 404, se quita en este cambio (D31).
- Que el PDF y los textos se pongan al día solos cuando cambia el CV: se copian a mano en cada cambio (D13 del plan).
- El índice lateral de las páginas de artículo de la referencia: P9. La imagen para compartir y el mapa del sitio: P6.

## Decisions

<!-- bstack:decisions -->
| ID | Decision | Answer | By | Criteria |
|---|---|---|---|---|
| D1 | Qué PDF se publica, si el del CV lleva el teléfono | Una variante sin teléfono, que genera quien construye: un interruptor nuevo en `CV.typ` del repositorio CV (privado, rama `dev`) omite el teléfono, el PDF se genera con el Typst de este Mac y ese archivo se copia al sitio. El PDF de las postulaciones no cambia, 2026-12-25 | owner | C2, C8 |
| D2 | Cuál de los dos PDF descarga el botón | El corto, de 2 páginas: es el que un reclutador archiva o reenvía; la versión larga es la página, 2026-12-25 | owner | C2 |
| D3 | Cómo se llega al CV desde la portada | Un tercer botón, "View CV", blanco, entre los dos que ya hay, 2026-12-25 | owner | C7 |
| D4 | Qué forma tiene la página | La de las páginas interiores de la referencia (`/en/high-output-management` y `/en/pstack`, capturadas a 1440 y 390 px el 2026-12-25): cabecera sobre la cuadrícula con título, línea en monoespaciada, entrada y una fila de enlaces a las secciones; debajo, secciones con título en serif y el contenido en tarjetas blancas. Sin prototipo: D7 del plan pide lo más parecido posible y la referencia ya tiene esta página | agent | C1, C3, C4, C5 |
| D5 | Qué texto llevan los puestos | El de `CV.md` entero: los 36 logros y las líneas de "Stack", con sus negritas y sus nombres de código en monoespaciada. El recorte del PDF corto (28 logros) vive en `CV.typ`, que la receta no nombra como fuente; por eso la página dice más que el PDF que descarga | agent | C4 |
| D6 | Cómo se llama la entrada de la navegación y dónde va | "CV", después de "Home": es una página, y lo primero que busca un reclutador | agent | C6 |
| D7 | Textos nuevos | Título "Curriculum vitae", pestaña "CV · Carlos Gomez", botones "Download PDF" y "View CV", enlaces "Skills", "Experience", "Education" y "Languages". Los títulos de sección son los del CV. El resumen no lleva título: es la entrada de la página | agent | C1, C7 |
| D8 | Si "Download PDF" lleva flecha | No: en el sitio "↓" ya quiere decir "baja en esta página" ("See projects ↓") y "↗" "sale del sitio" | agent | C1 |
| D9 | Cómo se descarga y con qué nombre | El enlace pide la descarga en vez de abrir el PDF en la pestaña, y el archivo conserva el nombre que tiene en el repositorio CV, que es con el que el dueño lo envía. Vive bajo `/cv/` | agent | C2 |
| D10 | Qué impide que un PDF con teléfono se publique | Una prueba lee el texto del PDF del sitio ya generado, con la misma regla que la prueba de las páginas (C5 de P1), y la publicación espera a los checks (C6 de P1) | agent | C8 |
| D11 | Dónde viven los datos del currículum | Una sola vez, en un archivo de datos o de contenido (`data-shape-first`); la página los recorre. El resumen, que ahora usan dos páginas, sale de un solo sitio | agent | internal |
| D12 | Cómo se mantiene al día el PDF | A mano, como los textos (D13 del plan): cuando cambia el CV se genera otra vez la variante y se copia | agent | internal |
| D13 | Cómo se llama el interruptor del CV | `--input phone=false`; sin él, el PDF de las postulaciones sale idéntico | agent | C2, C8 |
| D14 | Con qué se lee el PDF en los checks | `pdfjs-dist`, dependencia de desarrollo: el CI no trae `pdftotext`. La prueba vive en `pages.test.ts` para que la regla del teléfono exista una sola vez (`domain-in-one-place`) | agent | C8 |
| D15 | Dónde van los archivos que se sirven tal cual | En `public/`, dentro de la carpeta de su ruta (`public/cv/`) | agent | internal |
| D16 | Dónde viven el resumen y los datos del currículum | El resumen en `src/data/owner.ts`, que leen la portada y `/cv`; lo demás en `src/data/resume.ts` (`data-shape-first`, D11) | agent | C1, C7 |
| D17 | Medidas de la cabecera de `/cv` | Las de las páginas interiores de la referencia: título 30/36 px, línea en monoespaciada 12 px, resumen 14/16 px en 896 px de ancho, botones de 12 px con esquinas de 12 px; la fila empieza a 640 px. La línea usa el gris apagado del sitio, más oscuro que el de la referencia | agent | C1 |
| D18 | Direcciones de las secciones | `/cv#skills`, `/cv#experience`, `/cv#education` y `/cv#languages` | agent | C1 |
| D19 | Desde qué ancho las fechas van a la derecha del puesto | Desde 768 px, y no los 640 del resto del sitio: así la línea más larga no aprieta el puesto. En el teléfono el orden es puesto, empresa, fechas | agent | C4 |
| D20 | Cómo se guardan los puestos | `positions` en `resume.ts`, con las fechas y el lugar en un solo texto, los logros como HTML que solo usa `<strong>` y `<code>`, y las líneas "Stack" en una lista de cero, una o dos (`data-shape-first`) | agent | C4 |
| D21 | Qué forma tienen los grupos de habilidades | Una tarjeta blanca por grupo, como el resto de la página (D4), en dos columnas desde 768 px, el ancho de D19; se leen por filas. La lista de cada grupo se guarda en un solo texto, como la escribe el CV | agent | C3 |
| D22 | Qué forma tienen los estudios | Una tarjeta por estudio, con las fechas siempre debajo de la universidad: el título del MSc es demasiado largo para llevarlas al lado. "(in progress)" va en negrita con el título, y el de Computer Science también lleva su universidad, como en el CV | agent | C5 |
| D23 | Qué forma tienen los idiomas | Los dos en una sola tarjeta, con el nombre en negrita | agent | C5 |
| D24 | Cómo se escribe la dirección de una página en los enlaces | Sin barra final (`/cv`). GitHub Pages la manda a `/cv/`, y la cabecera compara sin la barra para marcar la página actual. El pie no marca ninguna, como antes | agent | C6 |
| D25 | Cómo se parten las palabras largas | Las listas de tarjetas de `/cv` declaran su columna (`grid-cols-1`); sin eso la columna crecía con la palabra más larga y ensanchaba la página. La línea de fechas no se encoge desde 768 px (D19): las fechas reales caben | agent | C9 |
| D26 | Las tarjetas "Contact" de la portada, que se salían por la derecha a 390 px con la letra al 200 % | Se arreglan en este cambio, 2026-12-25: su lista declara la columna y el correo se parte dentro de su tarjeta, como en D25. A tamaño normal la portada sigue igual | owner | C7 |
| D27 | El título de `/cv`, que ensanchaba la página a 394 px en un teléfono de 390 con la letra al 200 % | Se arregla en este cambio, 2026-12-25: "Curriculum" se parte solo cuando no cabe, en "Curricu-lum" o, si tampoco cabe (320 px), en "Cur-riculum", con guiones opcionales escritos en el título: Chrome no lo pone por sí mismo. A tamaño normal sigue en una línea | owner | C1, C9 |
| D28 | El botón del menú, que se salía 20 px a 320 px de ancho con la letra al 200 % | Se arregla en este cambio, 2026-12-25: el nombre de la cabecera cede el espacio y pasa a dos líneas; el botón y el cuadro "CG" no se encogen. A tamaño normal la cabecera sigue igual | owner | C6 |
| D29 | Las tarjetas de cifras de la portada, cuyos textos se salían a 320 px con la letra al 200 % (N5) | Se arregla en este cambio, 2026-12-25: van en una sola columna cuando dos medirían menos de 6rem cada una; a tamaño normal siguen de dos en dos en el teléfono y cuatro en fila en el computador | owner | C7 |
| D30 | Los textos de la cabecera y del pie que no crecían con la letra del visitante (N9) | Se arregla en este cambio, 2026-12-25: "@bettogamer", el copyright y los enlaces de la navegación dan su tamaño en rem, con la misma medida de antes a tamaño normal. A 320 px y 200 % "@bettogamer" va en dos líneas y la cabecera crece de 129 a 144 px | owner | C6 |
| D31 | El enlace de Pronóstico Mundial 2026 en el PDF publicado, que responde 404 (N12) | Se quita en este cambio, 2026-12-25: el proyecto sigue en el PDF con su nombre en negrita y su texto, sin enlace. Lo hace un segundo interruptor de `CV.typ`, `--input pronostico-link=false`; sin él, los PDF de las postulaciones salen idénticos y conservan el enlace | owner | C2 |
