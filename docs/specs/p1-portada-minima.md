# La portada mínima, publicada en bettogamer.github.io

Spec: approved 2026-12-24 19:18 · criteria 2d141c929e7c
Landed: 2026-12-25 · https://github.com/bettogamer/bettogamer.github.io/pull/1
Phase: P1

Hoy quien quiere saber quién es Carlos Gomez depende de que le manden el CV o de encontrar su
LinkedIn. Con este cambio hay una dirección pública, `https://bettogamer.github.io`, que lo presenta
en inglés en una sola página y dice cómo escribirle. Cada cambio que llega a `main` se publica solo.

## Criteria

<!-- bstack:criteria -->
| ID | Criterion | Proven by |
|---|---|---|
| C1 | Un reclutador abre `/` en el teléfono (390 px) y en el computador (1440 px) y lee, en este orden: "Carlos Gomez" como título principal, "Senior Mobile Engineer · iOS & Android", el resumen del CV palabra por palabra (de "Senior mobile engineer with over 20 years" a "core to how I work.") y tres enlaces: Email, LinkedIn y GitHub. Nada se corta ni obliga a desplazarse hacia los lados | walk |
| C2 | El reclutador activa cada enlace, con el ratón o solo con el teclado (se ve cuál tiene el foco): Email abre un correo nuevo para `betto.gomez@icloud.com`, LinkedIn lleva a `https://www.linkedin.com/in/c-alberto-gomez/` y GitHub a `https://github.com/bettogamer` | walk |
| C3 | El visitante ve los colores base de la referencia: fondo `#faf8f4`, texto `#171614`, enlaces `#c2410c` que pasan a `#9a3412` con el ratón encima; el título en serif y el resto en la fuente del sistema. La página no descarga ninguna fuente | walk |
| C4 | El visitante encuentra la versión en inglés en `/`, sin `/en/`; la página se declara en inglés y la pestaña dice "Carlos Gomez · Senior Mobile Engineer". `/es/` todavía no existe y responde 404 | walk |
| C5 | La página generada no contiene ningún número de teléfono ni otro correo que `betto.gomez@icloud.com` | integration |
| C6 | Un push a `main` publica el sitio sin pasos manuales, pero solo después de pasar los checks (tipos, formato y construcción). Si uno falla no se publica nada y sigue en línea la versión anterior. Un push a otra rama no publica | contract |

## Out

<!-- bstack:out -->
- Cabecera, navegación, menú móvil, pie y cuadrícula de fondo: P2.
- Tarjetas y el resto del contenido de la portada: P3.
- Cualquier otra página, también una página de error propia: las fases siguientes del plan.
- Textos en español: P7.
- Ciudad, zona horaria y disponibilidad para trabajo remoto, que sí están en el CV: sin fase asignada; se propone para P3.

## Decisions

<!-- bstack:decisions -->
| ID | Decision | Answer | By | Criteria |
|---|---|---|---|---|
| D1 | Qué correo se publica | `betto.gomez@icloud.com`, el mismo del CV, 2026-12-24 | owner | C2, C5 |
| D2 | Con qué nombre abre la portada | "Carlos Gomez", 2026-12-24 | owner | C1, C4 |
| D3 | Qué correo llevan los commits de un repositorio público | El anónimo de GitHub; los 3 commits anteriores se reescribieron antes de publicar nada, 2026-12-24 | owner | internal |
| D4 | Qué versión de TypeScript | La 6: `@astrojs/check` 0.9.12 no admite la 7. Medido con 6.0.3 y Astro 7.5.3 | agent | internal |
| D5 | Cómo se publica | Con la acción oficial de Astro para GitHub Pages; en un repositorio público no gasta cuota | agent | C6 |
| D6 | Cómo se comprueba la publicación real | Las reglas de C6 las comprueba una prueba; la dirección pública solo existe tras la primera fusión, y ahí la mira el dueño para dar su veredicto de la fase | agent | C6 |
| D7 | Texto de la pestaña | "Carlos Gomez · Senior Mobile Engineer" | agent | C4 |
| D8 | Cómo se comportan los enlaces de la portada | Subrayados, abren en la misma pestaña y con el foco marcado por un borde de 2 px | agent | C1, C2 |
| D9 | Ancho de la columna de texto | 768 px como máximo | agent | C1 |
| D10 | Dónde viven los textos que usa una sola página | En la propia página (`src/pages/index.astro`), no en un archivo de datos aparte: regla `easy-to-trace` | agent | internal |
| D11 | Convenciones del código | Plantilla en `src/layouts/PageLayout.astro`, datos en camelCase al inicio de la página, clases de Tailwind en el marcado, Prettier con comillas simples, TypeScript en modo `strict`, `@types/node` en la 24 como Node | agent | internal |
| D12 | Avisos de `npm audit` (3 moderados y 2 altos, en `svgo`, que trae Astro) | Se dejan: el único arreglo que ofrece npm baja Astro a la 5, y los avisos tratan de leer documentos hostiles, que este sitio no lee | agent | internal |
| D13 | Cómo frenan los checks la publicación | Dos trabajos: `check` pasa los checks y sube esa misma construcción, y `deploy` la publica solo si el primero pasó y es un push a `main` (regla `easy-to-trace`: no se construye dos veces). Los checks corren también en cada pull request | agent | C6 |
| D14 | Qué pasa con dos push seguidos a `main` | Se publican en fila; si se acumulan varios, solo el más nuevo de los que esperan (regla `separate-shared-state`) | agent | C6 |
| D15 | Publicar a mano desde GitHub, como trae la guía de Astro | No se incluye: solo publica un push a `main` | agent | C6 |
| D16 | Convenciones de las pruebas | El nombre empieza por el ID del criterio (`C6: ...`) y el archivo se llama como lo que lee; `yaml` para leer el flujo | agent | internal |
| D17 | Qué serif lleva el título | La del sistema, con la lista de Tailwind (Georgia en Windows); compararla con la referencia queda para P2 | agent | C3 |
| D18 | Nombres de los colores en el código | Por su papel: `paper`, `ink`, `accent`, `accent-hover`; solo los cuatro de C3, el resto en P2 | agent | C3 |
| D19 | Cómo se declara el idioma y el título de cada página | El inglés, fijo en la plantilla hasta P7 (regla `easy-to-trace`); el título lo da entero cada página y es obligatorio | agent | C4 |
| D20 | Qué cuenta como teléfono en la prueba | 7 dígitos o más, juntos o con separadores, o un enlace `tel:`; un rango de años no. Se lee todo el HTML generado, también el de las páginas futuras; si falla, nombra la página y nunca el número, porque el registro de GitHub es público | agent | C5 |
| D21 | Cómo corre la prueba de navegador | `playwright.config.ts` hace su propia construcción, levanta `preview` y lo apaga; dos tamaños para toda prueba de navegador, `phone` (390x844) y `desktop` (1440x900); si el puerto está ocupado, falla en vez de probar otra construcción. Repite el puerto por defecto en una línea en vez de leerlo de `astro.config.mjs` (regla `easy-to-trace`) | agent | internal |
| D22 | Dónde corre la prueba de navegador | Solo en `check:full`, en esta máquina; el CI corre `check` y no necesita navegador | agent | internal |
