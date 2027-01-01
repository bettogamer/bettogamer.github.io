# La portada es el índice del trabajo, y la navegación cuenta lo que hay en cada sección

Spec: approved 2027-01-01 18:10 · criteria 023ea7791b0b
Phase: P7

Hoy quien abre `https://bettogamer.github.io` lee una carta de presentación: la disponibilidad, el
puesto, el resumen del currículum, cuatro cifras y tres logros, antes que cualquier proyecto. Con
este cambio la portada dice en una línea qué construye Betto y enseña una tarjeta por sección con
su contador; la navegación de todas las páginas lee Home · Projects 6 · Writing 0 · CV, `/writing`
existe desde ya con su aviso de que aún no hay nada, y el contacto pasa al pie de todas las
páginas. El currículum sigue en `/cv`, sin cambios.

## Criteria

<!-- bstack:criteria -->
| ID | Criterion | Proven by |
|---|---|---|
| C1 | El visitante abre `/` a 1440 y a 390 px y ve, en este orden: una píldora con un punto naranja que dice "Updated" y una fecha (C2); el título "Carlos Gomez"; la línea "I build developer tools for coding with AI agents, and libraries for World of Warcraft addons."; el párrafo "This is where my work lives: the projects I have shipped and, from the first one on, what I write about building them."; y dos tarjetas de sección, una al lado de la otra en los dos tamaños: "Projects" · "6" · "Developer tools, libraries and web apps" y "Writing" · "0" · "Posts and articles. Nothing published yet". Debajo sigue la sección "Projects" como hoy, con bstack, taintlint y weave y el enlace "All projects →", y después el pie. Ya no ve la píldora de disponibilidad, "Senior Mobile Engineer · iOS & Android", el resumen del currículum, los botones "See projects", "View CV" y "Get in touch", las cuatro cifras (20+ years, 16 years, 4.8/5, 5 public projects), la sección "Highlights" ni la sección "Contact". Con el texto al 200 % a 390 px nada se corta ni hay scroll lateral | walk |
| C2 | El visitante lee en la píldora de la portada "Updated" y la fecha, con año, mes y día (`Updated 2026-12-25`), del último commit que cambió algo de lo que el sitio publica, las carpetas `src/` y `public/`: la misma que da `git log -1 --format=%cs -- src public` sobre el commit construido | walk |
| C3 | La fecha no se mueve con un commit que solo toca documentación, pruebas o recetas. Si la construcción no puede leer el historial completo (una copia con un solo commit), se detiene y dice por qué, en vez de publicar otra fecha | unit |
| C4 | El flujo que revisa y publica el sitio descarga el historial completo del repositorio, de modo que la fecha publicada es la de C2 y no la del último push | contract |
| C5 | El visitante que elige con el ratón, con el dedo o con Tab y Enter la tarjeta "Projects 6" de la portada llega a `/projects`, y con la tarjeta "Writing 0" llega a `/writing`. Toda la tarjeta es el enlace, y con el teclado el foco se ve en ella | walk |
| C6 | En las cuatro páginas (`/`, `/projects`, `/writing`, `/cv`) el visitante ve a 1440 px la cabecera en una sola línea: Home · Projects 6 · Writing 0 · CV, en ese orden, cada contador como un número pequeño junto al nombre de su sección, la página abierta marcada, y a la derecha "LinkedIn ↗"; "Contact" ya no está. A 390 px el botón del menú abre los mismos cuatro enlaces en el mismo orden, con sus contadores, y "LinkedIn ↗" al final. Desde 1024 px de ancho la cabecera sigue en una línea y sin scroll lateral, también con el texto al 200 %. Todo se recorre con el teclado, con el foco visible | walk |
| C7 | Los contadores salen de lo que hay: el de Projects es el número de tarjetas que lista `/projects` (hoy 6) y el de Writing el de publicaciones que lista `/writing` (hoy 0), iguales en la cabecera de las cuatro páginas, en el menú del teléfono y en las tarjetas de la portada. Añadir un proyecto a los datos cambia los tres sin tocar ningún otro texto | integration |
| C8 | En el pie de las cuatro páginas el visitante ve, a 1440 y a 390 px: bajo "Carlos Gomez", la línea "I build developer tools for coding with AI agents, and libraries for World of Warcraft addons." donde antes decía "Senior Mobile Engineer · iOS & Android"; la columna "Site" con Home, Projects, Writing y CV, en ese orden y sin contadores; y la columna "Contact", donde antes decía "Elsewhere", con "betto.gomez@icloud.com", que abre un correo a esa dirección, "LinkedIn ↗" y "GitHub ↗". Debajo sigue "© 2027 Carlos Gomez" | walk |
| C9 | El visitante abre `/writing`, desde la navegación o desde la tarjeta de la portada, a 1440 y a 390 px, y ve el título "Writing", la línea "Short posts and longer articles, in one place." y el aviso "Nothing published yet. The first post will appear here."; la navegación marca "Writing 0" como la página abierta. No hay fichas ni filtro | walk |
| C10 | Quien comparte `/` o `/writing` recibe su tarjeta, con las mismas reglas y la misma composición de imagen que las otras páginas. `/` · "Carlos Gomez · Projects and writing" · "Carlos Gomez builds developer tools for coding with AI agents and libraries for World of Warcraft addons. His projects and his writing live here." · imagen con la etiqueta "PROJECTS · WRITING", el título "Carlos Gomez" y la línea "Developer tools, libraries and web apps · Posts and articles". `/writing/` · "Writing · Carlos Gomez" · "Writing by Carlos Gomez: short posts and longer articles, in one place. Nothing is published yet; the first one will appear here." · imagen con la etiqueta "WRITING", el título "Posts and articles" y la línea "Short posts and longer articles, in one place". Las dos imágenes conservan al pie "bettogamer.github.io" y "Cochabamba, Bolivia (UTC−4) · Available for remote roles in US time zones", y ningún texto se corta ni toca la línea del pie. El mapa del sitio lista cuatro direcciones: las tres de antes y `https://bettogamer.github.io/writing/` | walk |
| C11 | El visitante ve el cuerpo de `/cv` y de `/projects` como en el sitio publicado, a 1440 y a 390 px: los mismos textos, medidas y colores entre la cabecera y el pie, y las mismas tarjetas para compartir. Los datos para buscadores siguen diciendo en las cuatro páginas que el puesto es "Senior Mobile Engineer". Ninguna página pide nada a otro sitio, descarga una fuente, deja un error en la consola ni tiene scroll lateral | walk |

## Out

<!-- bstack:out -->
- El estado de cada proyecto y el bloque de lo que está en curso en la portada: P8 del plan.
- Las fichas de posts, el filtro por tipo y el último post en la portada: P9. Los artículos y `/feed.xml`: P13.
- El diagrama del método y la clínica en la portada: P11 y P14. El español: P15.
- Cambios en el cuerpo de `/cv` y de `/projects`, y en sus imágenes para compartir: el plan los deja fuera de esta fase. "Senior Mobile Engineer" se queda en `/cv`, en su imagen y en los datos para buscadores.
- La tarjeta de QuantumDungeonTools en `/projects` (N19): la cifra de la portada que lo nombraba desaparece con este cambio, así que la portada ya no promete un proyecto que la página no lista; la tarjeta sigue en su cambio propio (D3 de P5).
- Los títulos que no caben y las palabras partidas con el texto al 200 % a 320 px (N10, N11): los casos de la portada estaban en "Highlights" y en la cifra de GitHub, que salen; los de `/cv` siguen en el cambio aparte ya aceptado, con N13 (el menú del teléfono más alto que la ventana; conserva sus cinco filas) y N20.
- Que los títulos de pestaña y los textos de las imágenes lean el nombre de un solo lugar (S1 de las revisiones de P4 y P6): sigue en su cambio aparte.
- Una página de error propia (404): sigue sin fase.

## Decisions

<!-- bstack:decisions -->
| ID | Decision | Answer | By | Criteria |
|---|---|---|---|---|
| D1 | Con qué texto abre la portada | El nombre como título y debajo una línea con lo que construye, más un párrafo corto, 2027-01-01. Se le mostraron tres borradores: este, la frase como título con el nombre de etiqueta, y la línea con el oficio ("Mobile engineer. I build…") | owner | C1 |
| D2 | Qué pasa con "Senior Mobile Engineer" fuera del cuerpo de la portada | Cambian los cuatro lugares: la pestaña de `/`, su descripción, su imagen para compartir y la línea del pie de todas las páginas, que pasa a ser la línea nueva de la portada, 2027-01-01. `/cv`, su imagen y los datos para buscadores conservan el puesto | owner | C8, C10, C11 |
| D3 | Dónde queda el contacto | "Contact" sale de la navegación y la sección de tarjetas sale de la portada; la columna "Elsewhere" del pie pasa a "Contact", con el correo, LinkedIn y GitHub en todas las páginas, 2027-01-01 | owner | C1, C6, C8 |
| D4 | De qué sale la fecha de "Updated" | Del último commit que cambió `src/` o `public/`, y no del día de la construcción, que se mueve con cada push aunque solo lleve documentación, ni de una fecha escrita a mano, 2027-01-01 | owner | C2, C3, C4 |
| D5 | Qué botones lleva la portada bajo el texto | Ninguno: las dos tarjetas de sección son la entrada, y el CV sigue en la navegación, 2027-01-01 | owner | C1, C5 |
| D6 | Qué dice el pie de las imágenes para compartir | Se queda como está en las tres de hoy, con la ciudad y la disponibilidad; la imagen nueva de `/writing` lleva el mismo pie, 2027-01-01 | owner | C10 |
| D7 | Cómo se lee el correo en el pie | La dirección escrita, como texto del enlace, para que se pueda leer y copiar sin un programa de correo, 2027-01-01 | owner | C8 |
| D8 | Qué cifras salen de la portada | Las cuatro. El plan nombra las cifras en años; "4.8/5" es del currículum (D15 del plan) y "5 public projects" la reemplaza la tarjeta Projects 6. Con ella se va la mención de QuantumDungeonTools (N19) | agent | C1 |
| D9 | Dónde va la fecha y cómo se escribe | En la píldora que hoy lleva la disponibilidad, como `Updated 2026-12-25` en la letra monoespaciada, igual que la referencia ("截至 2026-12-06", medido con Playwright el 2027-01-01). Es lo que el dueño vio en el borrador que eligió | agent | C1, C2 |
| D10 | Qué día es el de un commit | El que el commit lleva escrito, no el de su merge ni el de la publicación: un cambio hecho el día 2 y fusionado el 5 dice 2 | agent | C2 |
| D11 | Qué pasa si no se puede leer el historial | La construcción se detiene. Hoy el flujo de publicación descarga un solo commit, y con él `git log` daría sin avisar la fecha del último push: el flujo pasa a descargar el historial completo | agent | C3, C4 |
| D12 | Cómo se ve un contador | Un número pequeño en la letra monoespaciada junto al nombre, como en la referencia (10 px junto a 13 px); el enlace se lee "Projects 6". El pie lista las secciones sin contador | agent | C6, C8 |
| D13 | Qué cuenta cada contador | Projects, las tarjetas de `/projects`, también la que ya no está en línea y la del repositorio privado: es el 6 del plan. Writing, las publicaciones de `/writing` | agent | C7 |
| D14 | Cómo son las tarjetas de sección | Ocupan el lugar de las cuatro cifras, con su misma forma (nombre, número grande, una línea de detalle); toda la tarjeta es el enlace. El detalle de Projects son los tres tipos del filtro de `/projects` | agent | C1, C5 |
| D15 | Si la cabecera con contadores cabe | Sí: medida el 2027-01-01 con los cuatro enlaces y sus contadores, entra en una línea desde 1024 px, también con contadores de tres cifras y con el texto al 200 %. `/writing` se queda en esta fase | agent | C6 |
| D16 | Qué textos llevan `/writing` y las tarjetas para compartir de `/` y `/writing` | Los de C9 y C10, redactados por el agente con lo que el plan ya decidió (posts y artículos, D17) y dentro de los 70 a 160 caracteres que pide C7 de P6 (145 y 129). La línea de la imagen de `/` repite las dos tarjetas de sección. El dueño los aprueba al aprobar esta spec | agent | C9, C10 |
| D17 | Si hace falta un prototipo | No: la forma es la de la cabecera de la referencia, que la portada ya tenía, y el dueño eligió el texto entre tres borradores dibujados | agent | C1 |
| D18 | Qué pasa con los criterios de P6 que nombran la portada | C10 reemplaza lo que C1 y C2 de P6 dicen de `/` (título, descripción e imagen) y las tres direcciones de su C4, que pasan a cuatro. C7 de P6 sigue valiendo tal cual, ahora sobre cuatro páginas | agent | C10 |
| D19 | La receta `spec-sitio` decía que el español llega "from phase P7" | Se corrige a P15, que es lo que dice el plan (D22) | agent | internal |
| D20 | Dónde se define una sección | Nombre, dirección, contador y detalle de cada sección se escriben una vez en `src/data/navigation.ts`, y la cabecera, el menú y las tarjetas lo leen (`domain-in-one-place`); `navigationLinks` pasa ahí desde `links.ts`. Las publicaciones salen de `src/data/publications.ts`, hoy vacío | agent | C7 |
| D21 | El tamaño del contador en el menú del teléfono | 11 px, junto a los 14 px del nombre; en la cabecera, los 10 px de D12 | agent | C6, C7 |
| D22 | El detalle de la tarjeta "Writing" | Texto fijo, "Nothing published yet": la fase que publique el primer post (P9) lo cambia | agent | C1, C7 |
| D23 | Qué es no poder leer el historial completo | Cualquier copia superficial, tenga los commits que tenga, una carpeta sin historial, o un historial sin commits en `src/` ni `public/`: la construcción se detiene y dice cómo arreglarlo. `npm run dev` también falla ahí al abrir `/` | agent | C3 |
| D24 | Qué fecha da una construcción con cambios sin commit | La del último commit: los cambios sin guardar no cuentan | agent | C2, C3 |
| D25 | Dónde vive la línea de lo que construye | `owner.tagline` en `src/data/owner.ts`, porque la leen la portada y el pie (`data-shape-first`) | agent | C1, C8 |
| D26 | Qué se borra con el contenido que sale de la portada | Los componentes y datos que nada más usa: `StatCard`, `HighlightCard`, `ContactCard`, `stats.ts` y `highlights.ts`, con sus pruebas de navegador. El correo pasa al pie y "Contact" sale de la navegación en el mismo commit, para no dejar un enlace sin destino | agent | C1, C6, C8 |
| D27 | Las tarjetas de sección y la fecha con el texto al 200 % a 390 px | Las tarjetas se apilan en una columna en vez de cortar su texto; la fecha no se parte por dentro. Lado a lado vale para el tamaño de texto normal | agent | C1 |
| D28 | Cómo cabe la cabecera a 1024 px con el texto al 200 % | Los enlaces no se parten y la fila pierde su separación mínima desde 1024 px, en vez de encoger el texto o el relleno. Con los contadores de hoy sobran unos 26 px; con contadores de tres cifras no cabría, al contrario de lo que dice D15 (calculado, no probado): C6 no lo pide | agent | C6 |
| D29 | Cómo se ve el aviso de `/writing` | Texto suelto en gris, sin caja, para que no parezca una ficha; sale solo mientras no hay publicaciones, y con la primera lo sustituye la lista | agent | C9 |
| D30 | Cómo se sabe que las tarjetas de sección son enlaces | Llevan junto al nombre la flecha "→" de "All projects", también en el teléfono, donde no hay cursor que lo diga. Lo encontró el recorrido (N24) y el dueño pidió arreglarlo con la flecha, 2027-01-01. La flecha es adorno: el enlace se sigue leyendo "Projects 6" y "Writing 0" | owner | C1, C5 |
| D31 | Cómo se ve la flecha de una tarjeta de sección | Con la letra, el tamaño, el peso y el color oscuro de la de "All projects", en la línea del nombre: heredando la letra monoespaciada gris y pequeña de esa línea se veía más débil. Sin efecto propio al pasar el ratón; el borde de la tarjeta sigue igual | agent | C1 |
