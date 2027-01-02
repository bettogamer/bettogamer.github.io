# Cada proyecto dice si está en curso o terminado, y la portada enseña lo que está en curso

Spec: approved 2027-01-01 21:01 · criteria 3b8b92c2718e
Landed: 2027-01-02 · https://github.com/bettogamer/bettogamer.github.io/pull/9
Phase: P8

Hoy `/projects` muestra seis tarjetas que se leen todas igual: no se sabe en qué trabaja Betto ahora
ni qué dio por terminado. Dos de ellas ya no representan su trabajo, y faltan dos proyectos en los
que trabaja a diario. Con este cambio la lista es la que él eligió, cada tarjeta dice su estado,
`/projects` se filtra por estado y por tipo a la vez, y la portada enseña lo que está en curso.

## Criteria

<!-- bstack:criteria -->
| ID | Criterion | Proven by |
|---|---|---|
| C1 | El visitante abre `/projects` a 1440 y a 390 px y ve seis tarjetas, en este orden, cada una con su tipo y su estado junto al nombre: bstack · "Developer tool" · "In progress"; Barebone · "Library" · "In progress"; Briefly · "Web app" · "In progress"; SimonCloud · "Web app" · "In progress"; taintlint · "Developer tool" · "Finished"; weave · "Library" · "Finished". Ya no están craft ni Pronóstico Mundial 2026. La navegación de todas las páginas y la tarjeta de sección de la portada siguen diciendo Projects 6 | walk |
| C2 | La tarjeta de Barebone dice "Headless UI library for World of Warcraft addons: behavior and looks live apart, so each addon brings its own styles and can switch them live." y "Lua". La de Briefly, "Client portal where each client follows their projects and sends requests as text, dictation or files; each request turns into a piece of work they can see." y "Next.js · TypeScript · Supabase · Drizzle · Vercel". Las dos llevan al pie la nota "Private repository" y ningún enlace. La de taintlint añade al final de su texto "Updated for each new World of Warcraft version.". Los textos, tecnologías, enlaces y notas de bstack, SimonCloud y weave no cambian | walk |
| C3 | Sobre las tarjetas de `/projects` el visitante ve dos filas de botones, cada una con su rótulo a la vista. "Status": "All (6)", "In progress (4)" y "Finished (2)". "Type": "All (6)", "Web apps (2)", "Developer tools (2)" y "Libraries (2)". Al abrir, los dos "All (6)" van en negro y la línea dice "Showing 6 of 6". Elige "In progress (4)": quedan bstack, Barebone, Briefly y SimonCloud y "Showing 4 of 6". Elige además "Libraries (2)": queda solo Barebone y "Showing 1 of 6", con los dos botones en negro. Vuelve a "All (6)" en "Status": quedan Barebone y weave y "Showing 2 of 6". En cada fila hay siempre un botón elegido, y solo uno; las cifras de los botones no cambian al filtrar | walk |
| C4 | El visitante elige "Finished (2)" y "Web apps (2)", que no comparten ningún proyecto: no queda ninguna tarjeta, la línea dice "Showing 0 of 6" y donde iban las tarjetas lee "No projects match both filters.". Al elegir otro botón que sí tenga proyectos, el aviso desaparece y salen sus tarjetas | walk |
| C5 | Solo con el teclado, el tabulador pasa por los botones de "Status", luego por los de "Type" y luego por los enlaces de las tarjetas que quedan, con el foco visible; Intro o Espacio elige un botón y el foco se queda en él. A quien usa un lector de pantalla las filas se le presentan como los grupos "Filter by status" y "Filter by type", con el botón elegido de cada una como pulsado; cada elección le anuncia la línea de la cuenta, también cuando la cifra es la misma que antes. Elegir no cambia la dirección, y al recargar vuelven las seis tarjetas y los dos "All (6)" | walk |
| C6 | El visitante abre la portada a 1440 y a 390 px y, debajo de las tarjetas de sección, ve "In progress" con el enlace "All projects →" a su derecha y cuatro tarjetas: bstack, Barebone, Briefly y SimonCloud, de dos en dos en el computador y una debajo de otra en el teléfono. Cada una lleva el mismo nombre, tipo, texto, tecnologías y pie que en `/projects`, sin repetir el estado, que ya lo dice el título. Solo sus enlaces se pueden pulsar: "GitHub ↗" de bstack abre `https://github.com/bettogamer/bstack`, y las otras tres llevan la nota "Private repository". Ya no están la sección "Projects" ni las tarjetas de taintlint y weave | walk |
| C7 | El párrafo de la portada dice "This is where my work lives: the projects I am building, the ones I have finished and, from the first one on, what I write about them.". La entrada de `/projects` dice "Web apps built solo with spec-driven, agent-assisted workflows, and developer tooling for Claude Code and the World of Warcraft addon ecosystem, built with the same AI-assisted workflows I introduced at work." | walk |
| C8 | En `/` y en `/projects`, a 1440 y a 390 px, y a 390 px con el texto al 200 %, nada se corta ni hay scroll lateral: las etiquetas de una tarjeta y los botones de una fila bajan de línea cuando no caben | walk |
| C9 | El HTML publicado de `/projects` contiene las seis tarjetas con su estado y ninguna oculta, y no muestra el aviso de C4: quien llega sin JavaScript las ve todas. Su descripción para buscadores y para compartir es "Projects by Carlos Gomez: developer tools and libraries for Claude Code and World of Warcraft addons, and web apps built solo with agent-assisted workflows." | integration |
| C10 | Las cifras de los botones y del contador, y las tarjetas de la portada, salen de los datos: un proyecto que pasa de "In progress" a "Finished" cambia de cuenta en `/projects` y sale de la portada sin tocar nada más | integration |

## Out

<!-- bstack:out -->
- Una página por proyecto, una página `/now`, y las fechas o el historial de cada proyecto: fuera del plan.
- El estado "siguiente": se agrega cuando haya un proyecto que lo lleve (D2).
- craft, Pronóstico Mundial 2026 y QuantumDungeonTools: no tienen tarjeta (D1). N19 se cierra sin tarjeta.
- El CV: `/cv`, su PDF y el repositorio CV no cambian, y el PDF sigue nombrando Pronóstico Mundial 2026.
- Las imágenes para compartir: no nombran proyectos ni cuentas, y siguen siendo ciertas.
- Una página pública de Barebone o de Briefly, o abrir sus repositorios: decisión aparte del dueño.
- La página propia de bstack: P10.

## Decisions

<!-- bstack:decisions -->
| ID | Decision | Answer | By | Criteria |
|---|---|---|---|---|
| D1 | Qué proyectos entran | bstack, SimonCloud, taintlint, Barebone, Briefly y weave, 2027-01-01. Salen craft, al que reemplazará Barebone, y Pronóstico Mundial 2026, que ya no está en línea; QuantumDungeonTools no entra. Cambia D1 y D3 de P5 | owner | C1 |
| D2 | Qué estados hay | Dos, "In progress" y "Finished", 2027-01-01. Cambia D20 del plan, que decía publicado, en curso y siguiente: hoy nadie lleva el último, y el dueño llama finalizado al primero | owner | C1, C3 |
| D3 | Qué estado lleva cada uno | En curso: bstack, Barebone, Briefly y SimonCloud, este mientras avance la maestría. Finalizados: taintlint y weave, 2027-01-01 | owner | C1 |
| D4 | Cómo se dice que taintlint se sigue actualizando | Con una frase en su texto, no con un tercer estado, 2027-01-01 | owner | C2 |
| D5 | Cómo conviven los dos filtros | Dos filas que se combinan: quedan las tarjetas que cumplen las dos, 2027-01-01 | owner | C3, C4 |
| D6 | Qué muestra la portada | Solo lo que está en curso, en lugar de la sección "Projects", 2027-01-01 | owner | C6 |
| D7 | Nombrar Barebone y Briefly, que son repositorios privados | Sí: el dueño los puso en la lista y confirmó que Briefly es suyo, 2027-01-01. Llevan la nota de SimonCloud y ningún enlace | owner | C2 |
| D8 | De dónde salen los textos de Barebone y Briefly, que el CV no tiene | Redactados por el agente con lo que sus planes dan por verificado, sin prometer lo que falta. El dueño los aprueba con esta spec | agent | C2 |
| D9 | Los dos párrafos que dejan de ser ciertos | "the projects I have shipped" no describe una portada con lo que está en curso; "MSc projects" y "to production" no describen Briefly ni SimonCloud en curso. Textos nuevos en C7 y C9, que el dueño aprueba con esta spec | agent | C7, C9 |
| D10 | En qué orden van las tarjetas | Primero lo que está en curso, para que `/projects` empiece como la portada; dentro, bstack y Barebone, que son lo más reciente para desarrolladores, y luego las dos aplicaciones | agent | C1, C6 |
| D11 | Qué forma tienen las tarjetas de la portada | La de `/projects`: tres de las cuatro no tienen enlace, y la tarjeta de hoy es toda ella un enlace | agent | C6 |
| D12 | Cómo es la etiqueta del estado | Como la del tipo y a su lado, con palabras y sin color propio: el naranja y el negro ya quieren decir otra cosa en el sitio | agent | C1 |
| D13 | Qué cuentan los botones al combinar | Siempre el total de su estado o su tipo, como hoy; lo que queda a la vista lo dice la línea "Showing" | agent | C3 |
| D14 | Cuándo cambia un estado | A mano en los datos, cuando el dueño lo diga; nada lo calcula. El de SimonCloud no cambia solo al acabar la maestría | agent | C10 |
| D15 | Si hace falta un prototipo | No: el dueño eligió la disposición de los filtros y de la portada sobre esquemas dibujados, y las piezas ya existen en el sitio | agent | internal |
| D16 | De dónde salen los estados y sus etiquetas en el código | De una sola estructura, `projectStatuses`, junto a `projectTypes`, y no de textos en la tarjeta (`domain-in-one-place`) | agent | C1 |
| D17 | Qué muestra la portada hasta construir C6 | Los proyectos con enlace, derivados de la lista única y no de otra hecha a mano (`easy-to-trace`); C6 lo reemplaza | agent | internal |
| D18 | Dónde va el rótulo de cada fila de filtros | A la izquierda de sus botones desde 640 px y encima en el teléfono, con la letra gris pequeña de la línea de la cuenta | agent | C3 |
| D19 | De dónde salen los botones de estado y qué filtro está elegido | Los botones, de `projectStatuses` y `projects` (`domain-in-one-place`); lo elegido se lee de los botones pulsados, sin guardarlo aparte (`easy-to-trace`) | agent | C3 |
| D20 | Cómo es el aviso de que nada cumple los dos filtros | Un párrafo vacío tras la línea de la cuenta, con el estilo del aviso de `/writing`; el script escribe su texto según lo que queda a la vista (`easy-to-trace`) y queda fuera de lo que se anuncia, que sigue siendo solo la cuenta | agent | C4, C5, C9 |
| D21 | Cómo sabe la tarjeta que está en la portada | Con una sola propiedad, `underStatusTitle`, que quita el estado y baja el nombre a h3, en vez de dos que podrían contradecirse (`types-reject-impossible`) | agent | C6 |
| D22 | De dónde salen el título y las tarjetas de la portada | Del estado "In progress" de los datos (`domain-in-one-place`, `easy-to-trace`); la tarjeta anterior, `ProjectCard`, se borró | agent | C6, C10 |
| D23 | Desde qué ancho van de dos en dos las tarjetas de la portada | Desde 1024 px, donde antes empezaban las tres columnas | agent | C6 |
| D24 | Qué pasa con la dirección `/#projects` | Desaparece con la sección que la llevaba; nada del sitio la enlazaba, y un enlace de fuera abre la portada desde arriba | agent | C6 |
