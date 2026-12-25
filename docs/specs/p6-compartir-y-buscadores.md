# Cada página se comparte con su tarjeta, y los buscadores encuentran el sitio

Spec: approved 2026-12-25 12:22 · criteria ae55cd94c3cb
Landed: 2026-12-25 · https://github.com/bettogamer/bettogamer.github.io/pull/7
Phase: P6

Hoy quien pega `https://bettogamer.github.io` en una publicación de LinkedIn, o lo manda por un
chat, ve una dirección pelada: las tres páginas solo llevan su título. La pestaña del navegador no
tiene icono (`/favicon.ico` responde 404) y un buscador no recibe ni mapa del sitio ni
`robots.txt`. Con este cambio cada página lleva su título, su descripción y su imagen para
compartir, la pestaña muestra un icono propio, y los buscadores reciben el mapa del sitio y los
datos de quién es la persona del sitio. Lo que se lee dentro de las páginas no cambia.

## Criteria

<!-- bstack:criteria -->
| ID | Criterion | Proven by |
|---|---|---|
| C1 | Quien comparte una página recibe su tarjeta: el HTML de cada una declara su título, su descripción, su dirección pública y su imagen, tanto para buscadores como para compartir. `/` · "Carlos Gomez · Senior Mobile Engineer" · "Senior mobile engineer with over 20 years in software, 16 of them building native iOS applications, now shipping on iOS and Android in Swift and Kotlin." · `https://bettogamer.github.io/`. `/cv/` · "CV · Carlos Gomez" · "Curriculum vitae of Carlos Gomez, Senior Mobile Engineer: technical skills, seven positions since 2005, education and languages, with a PDF to download." · `https://bettogamer.github.io/cv/`. `/projects/` · "Projects · Carlos Gomez" · "Projects by Carlos Gomez: developer tools and libraries for Claude Code and World of Warcraft addons, and web apps built solo from requirements to production." · `https://bettogamer.github.io/projects/`. Las tres dicen además que el sitio se llama "Carlos Gomez", que el autor es "Carlos Gomez", que están en inglés (`en_US`), que son de tipo `website` y que la tarjeta es la de imagen grande (`summary_large_image`); ninguna nombra una cuenta de X. La dirección de la imagen es absoluta, empieza por `https://bettogamer.github.io/`, y su texto alternativo es el título de la página | walk |
| C2 | Quien abre la imagen de cada página ve una imagen de 1200 × 630 px, PNG o JPEG, de menos de 300 KB, con la misma composición en las tres: fondo `#faf8f4`, una barra naranja `#c2410c` a todo lo alto del borde izquierdo, arriba una etiqueta naranja en mayúsculas espaciadas, en el centro el título en Georgia negrita y debajo una línea en el tono apagado; al pie, bajo una línea fina, "bettogamer.github.io" en negrita, "Cochabamba, Bolivia (UTC−4) · Available for remote roles in US time zones" en pequeño y un punto naranja a la derecha. Portada: "SENIOR MOBILE ENGINEER · IOS & ANDROID" · "Carlos Gomez" · "20+ years in software · 16 years in iOS · Swift & Kotlin". CV: "CURRICULUM VITAE" · "Carlos Gomez — Senior Mobile Engineer" · "Skills · Experience · Education · Languages · PDF". Proyectos: "PROJECTS" · "Web apps, developer tools and libraries" · "For Claude Code, World of Warcraft addons and the web". Ningún texto se corta ni toca la línea del pie, y la imagen no lleva foto, teléfono ni correo | walk |
| C3 | El visitante ve en la pestaña del navegador, en las tres páginas, el icono del sitio: un cuadrado de esquinas redondeadas en `#171614` con una "B" clara (`#faf8f4`) en serif negrita y un punto naranja `#c2410c` abajo a la derecha; la letra se distingue a 16 px, en una barra de pestañas clara y en una oscura. `/favicon.svg` y `/favicon.ico` responden 200 y la consola ya no muestra el 404 de `/favicon.ico` al cargar una página. Para la pantalla de inicio de un teléfono hay un icono de 180 × 180 px con el mismo dibujo. La "B" se ve igual en un equipo sin Georgia: va dibujada, no escrita con una fuente | walk |
| C4 | Un buscador abre `/sitemap-index.xml` y, siguiendo el mapa al que lleva, encuentra exactamente tres direcciones: `https://bettogamer.github.io/`, `https://bettogamer.github.io/cv/` y `https://bettogamer.github.io/projects/`; el PDF no está en el mapa. `/robots.txt` deja pasar a todos, también a los rastreadores de IA, sin cerrar ninguna ruta, y en su línea `Sitemap:` da la dirección completa de ese mapa, con el dominio público | walk |
| C5 | Un buscador lee en cada página, como datos estructurados, que el sitio se llama "Carlos Gomez" y que su persona es Carlos Gomez, también conocido como "bettogamer", de puesto "Senior Mobile Engineer", con el sitio `https://bettogamer.github.io/` y los perfiles `https://www.linkedin.com/in/c-alberto-gomez/` y `https://github.com/bettogamer`. Esos datos no llevan correo, teléfono, dirección postal ni otro nombre | walk |
| C6 | El visitante ve las tres páginas como antes de este cambio, a 1440 y a 390 px: los mismos textos, medidas y colores que el sitio publicado, la misma pestaña salvo el icono, ninguna petición a otro sitio y ninguna fuente descargada | walk |
| C7 | Toda página que el sitio genera, las de hoy y las que lleguen, cumple lo mismo o la cadena de checks falla: título y descripción propios, que ninguna otra página repite, la descripción de 70 a 160 caracteres; dirección canónica igual a la suya, con el dominio público y la barra final; imagen para compartir que existe entre los archivos publicados y mide 1200 × 630 px; datos estructurados que se pueden leer; y un lugar en el mapa del sitio, que no lista ninguna dirección que no sea una página generada. Ni los datos estructurados, ni `robots.txt`, ni el mapa, ni los iconos contienen un correo o un teléfono | integration |

## Out

<!-- bstack:out -->
- RSS: llega con los escritos, en P9. Analítica: el plan la deja fuera.
- Dar de alta el sitio en Google Search Console o en Bing y enviarles el mapa: lo hace el dueño con su cuenta. Si pide una etiqueta de verificación en la página, entra por la ruta `fix`.
- La versión en español: sus direcciones alternas por idioma, su `es` en las tarjetas y sus imágenes con texto en español llegan con P7.
- Las imágenes de `/bstack` y de los escritos: cada fase trae la de sus páginas (P8, P9); C7 hace fallar los checks si falta una.
- Una página de error propia (404): sigue sin fase asignada.
- La cuenta de X en las tarjetas: D10 del plan no la enlaza. Una foto en la imagen: D9 del plan.
- Un manifiesto de aplicación web y el color de la barra del navegador: la referencia no los tiene y nadie los pidió.
- Los otros datos estructurados de la referencia (migas, preguntas frecuentes, listas): no tienen equivalente aquí.
- Que los títulos de pestaña lean el nombre de un solo lugar (S1 de la revisión de P4): sigue en su cambio aparte, ya aceptado.

## Decisions

<!-- bstack:decisions -->
| ID | Decision | Answer | By | Criteria |
|---|---|---|---|---|
| D1 | Qué letra lleva el icono | "B", por Betto y bettogamer, 2026-12-25. Se le mostraron "C", "B" y "CG" a 16, 32, 64 y 180 px sobre barra clara y oscura | owner | C3 |
| D2 | Cuántas imágenes para compartir hay y con qué letra va el título | Una por página, como la referencia, con el título en Georgia, la serif de los títulos del sitio, 2026-12-25. Se le mostraron los tres borradores en serif y en sans | owner | C1, C2 |
| D3 | Qué nombres llevan los datos de persona | "Carlos Gomez" y, como nombre alterno, "bettogamer"; ni "Betto Gomez" ni el nombre completo del CV, 2026-12-25. Nada que no sea ya público | owner | C5 |
| D4 | A quién deja pasar `robots.txt` | A todos, también a los rastreadores de IA, como la referencia, 2026-12-25 | owner | C4 |
| D5 | Qué forma tienen el icono y la imagen | Las de la referencia, medidas con Playwright el 2026-12-25: icono de una letra clara sobre cuadrado oscuro redondeado con punto naranja, e icono de 180 px para el teléfono; imagen de 1200 × 630 con barra, etiqueta, título, línea y pie con el dominio. Sin prototipo: D7 del plan pide lo más parecido posible y la referencia ya tiene las dos cosas | agent | C2, C3 |
| D6 | Qué descripción lleva cada página | Portada: el comienzo del resumen del CV, recortado a 152 caracteres. CV y proyectos: una frase nueva con lo que la página contiene, de 152 y 158. Caben en lo que un buscador enseña, unos 160 | agent | C1 |
| D7 | Qué textos lleva cada imagen | Portada: el titular, el nombre y tres cifras de sus tarjetas. CV: el nombre con el puesto y las secciones de la página. Proyectos: los tres tipos del filtro, sin contar proyectos, porque la cuenta cambia cuando entre la tarjeta de QuantumDungeonTools (N19). Al pie de las tres, la etiqueta de la portada con la ciudad y la disponibilidad | agent | C2 |
| D8 | Qué título lleva la tarjeta | El de la pestaña, sin cambios. El texto alternativo de la imagen es ese mismo título, como en la referencia | agent | C1 |
| D9 | Qué dirección es la canónica | La que termina en barra (`/cv/`): es la que sirve GitHub Pages, que redirige `/cv` con un 301. Los enlaces del sitio no cambian | agent | C1, C4 |
| D10 | Qué color lleva el punto del icono | El acento del sitio, `#c2410c`. El borrador y la referencia usan `#ea580c`, que no es un color del plan | agent | C3 |
| D11 | Si hay `/favicon.ico` además del SVG | Sí, de 32 px: los navegadores lo piden aunque la página no lo nombre, y hoy deja un 404 en la consola. La referencia no lo tiene | agent | C3 |
| D12 | Cómo va escrito `robots.txt` | Una sola regla para todos y la línea del mapa. La referencia nombra uno por uno a los rastreadores de IA para decirles lo mismo que la regla general ya dice | agent | C4 |
| D13 | Qué datos estructurados lleva cada página | El sitio (nombre y dirección), para que un buscador lo llame "Carlos Gomez" y no por su dominio, y la persona con los datos de D3. En las tres páginas, como la referencia. Sin correo: ya está en la sección de contacto, y aquí solo serviría a quien los recolecta | agent | C5 |
| D14 | Qué etiquetas de X lleva la página | Solo la que pide la tarjeta de imagen grande, que también leen otros servicios; ninguna cuenta (D10 del plan) | agent | C1 |
| D15 | Quién prueba la tarjeta en el inspector de LinkedIn | El dueño, después del merge, como veredicto de la fase: el inspector solo lee la dirección pública y rechaza a un agente. El recorrido comprueba en la copia local lo que el inspector lee: las etiquetas, las direcciones y las imágenes | agent | C1, C2 |
| D16 | Cómo se asegura que una página futura no llegue sin tarjeta | Con una prueba que recorre todas las páginas generadas (C7), y no una lista de las tres de hoy | agent | C7 |
| D17 | De dónde salen las imágenes | Son archivos del repositorio, dibujados una vez en este Mac, y no se dibujan al construir: la máquina de GitHub no tiene Georgia y sacaría otra letra. Si cambia un texto de D7 se dibuja de nuevo | agent | internal |
| D18 | Qué cambia en la receta del recorrido | Deja de dar por conocido el 404 de `/favicon.ico` | agent | internal |
| D19 | De dónde sale la dirección canónica de una página | De su propia ruta, con la barra final siempre puesta, y no de un dato escrito en cada página (`easy-to-trace`) | agent | C1 |
| D20 | Cómo se obliga a una página nueva a traer su tarjeta | `PageLayout.astro` exige `description` y `shareImage`, y `shareImage` solo admite `/share/<nombre>.png`: sin ellos falla `npm run types` (`types-reject-impossible`) | agent | C1, C7 |
| D21 | Dónde viven las imágenes y las descripciones | Una PNG por página en `public/share/`, con el nombre de la página (`home`, `cv`, `projects`); la descripción se escribe en su página, y las etiquetas en `PageLayout.astro` | agent | C1, C2 |
| D22 | Con qué se dibujan las imágenes | Con `scripts/draw-share-images.ts`, que se corre a mano y no entra en la construcción: una lista con los textos de cada página y una sola plantilla (`data-shape-first`), con los colores leídos de `global.css` (`domain-in-one-place`). La carpeta `scripts/` es nueva, para herramientas que se corren a mano | agent | C2 |
| D23 | Qué medidas tiene la imagen | La barra (14 px), los márgenes y el pie, los de la imagen de la referencia; el título a 68 px en las tres, y en la del CV se parte tras la raya para que "Senior Mobile Engineer" quede en una línea. Lo que no es título va en la letra del sistema, como en el sitio | agent | C2 |
| D24 | De dónde sale el dibujo del icono | De `public/favicon.svg`: la "B" es el contorno de Georgia negrita, y el radio y el punto son los de la referencia. `scripts/draw-icons.ts` saca de él el `.ico` y el de 180 px (`domain-in-one-place`). Los tres colores van escritos en el SVG, que no puede leer los de `global.css` | agent | C3 |
| D25 | Qué esquinas tiene el icono del teléfono | Rectas, con el mismo dibujo a sangre: el teléfono las redondea él mismo, y iOS pintaría de negro las transparentes. El dueño lo confirmó el 2026-12-25 | owner | C3 |
| D26 | Si la página nombra `/favicon.ico` | No: el que lo necesita lo pide solo (D11). La página nombra el SVG y el del teléfono | agent | C3 |
| D27 | Cómo se escriben los datos estructurados | Un solo bloque JSON-LD en `PageLayout.astro`, igual en todas las páginas, con el sitio y la persona enlazados (`publisher`); una página nueva lo recibe sin declarar nada | agent | C5, C7 |
| D28 | De dónde salen el puesto y los perfiles | El puesto, de `owner.jobTitle`, del que también sale el titular; los perfiles, de la lista del pie (`elsewhereLinks`): uno que se añada allí entra también aquí (`domain-in-one-place`) | agent | C5 |
| D29 | Con qué se hace el mapa del sitio | Con `@astrojs/sitemap`, la integración oficial de Astro (dependencia nueva), que añade sola cada página generada, y no con un mapa escrito a mano | agent | C4, C7 |
| D30 | Qué mira la prueba de C7 y qué no | Vive en `pages.test.ts` y recorre las páginas generadas; solo admite PNG, como `shareImage`; cuenta el largo sobre el texto ya decodificado; busca correos y teléfonos en todo archivo de la raíz que no sea HTML, menos en los trazos de los SVG, que son series de números; y cuando falla nombra el archivo, nunca el contacto hallado | agent | C7 |
| D31 | De dónde sale `robots.txt` | Es un archivo escrito a mano en `public/`: el dominio de su línea `Sitemap:` repite el de `astro.config.mjs`. Lleva `Allow: /`, que es redundante, para que el paso abierto se lea | agent | C4 |
| D32 | Qué tamaño lleva en la imagen la línea de la ciudad y la disponibilidad | 28 px, en vez de los 21 de la referencia (D23), en las tres y en una sola línea: en un teléfono de 390 px los 21 quedaban en unos 7 y casi no se leía (N22 del recorrido, 2026-12-25) | owner | C2 |
| D33 | Qué alto de línea lleva esa línea a 28 px | 40 px, la misma proporción que antes; por eso el pie sube 10 px y el título 5 | agent | C2 |
| D34 | Qué tamaño lleva el dominio en la imagen | 28 px en negrita, en vez de 24, con el mismo alto de línea, en las tres: a 24 se veía más pequeño que la línea de debajo, ya agrandada (D32). Se le mostró la imagen del CV con los dos tamaños, 2026-12-25 | owner | C2 |
