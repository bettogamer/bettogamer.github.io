# La portada con el aspecto de poteto.fyi

Spec: approved 2026-12-24 20:16 · criteria 5d6b42e1adef
Phase: P2

Hoy la portada dice quién es Carlos Gomez, pero es una columna de texto sin cabecera ni pie, y quien
no tiene un programa de correo pulsa "Email" y no llega a ver la dirección. Con este cambio la misma
información se ve como la referencia que eligió el dueño: cabecera fija con LinkedIn siempre a mano,
cuadrícula tenue, tarjetas de contacto con el dato escrito y pie con mapa del sitio. Las páginas de
las fases siguientes heredan esa cabecera y ese pie.

## Criteria

<!-- bstack:criteria -->
| ID | Criterion | Proven by |
|---|---|---|
| C1 | Un reclutador abre `/` en el computador (1440 px) y ve una cabecera de 65 px de alto con un cuadro negro "CG", "Carlos Gomez" y debajo "@bettogamer"; en el centro "Home" y "Contact", con "Home" marcado en negro como página actual; y en la esquina derecha un botón "LinkedIn ↗" que lleva a `https://www.linkedin.com/in/c-alberto-gomez/`. Al bajar por la página, en el computador y en el teléfono (390 px), la cabecera sigue arriba | walk |
| C2 | El visitante activa "Contact", con el ratón o solo con el teclado, y la página baja hasta el título "Contact" sin que la cabecera lo tape; "Home" y el bloque "CG Carlos Gomez" lo devuelven arriba. Se ve siempre qué enlace tiene el foco | walk |
| C3 | En el teléfono (390 px) la cabecera muestra "CG Carlos Gomez @bettogamer" y un botón de menú, sin la navegación ni LinkedIn. Al pulsarlo aparecen debajo "Home", "Contact" y "LinkedIn ↗" y empujan la página hacia abajo. Se cierra al pulsar otra vez el botón, al elegir un enlace o con Escape, que devuelve el foco al botón. Un lector de pantalla oye "Open menu" o "Close menu" y si está abierto. Con el menú cerrado, el teclado no pasa por sus enlaces | walk |
| C4 | El visitante ve sobre una cuadrícula tenue de 36 px, en este orden, "Carlos Gomez" como título principal en serif, "Senior Mobile Engineer · iOS & Android" y el mismo resumen del CV de P1, palabra por palabra, en el tono apagado `#57534e` | walk |
| C5 | Bajo el título "Contact", el visitante ve tres tarjetas blancas de borde fino y esquinas de 16 px: "Email" con `betto.gomez@icloud.com`, "LinkedIn" con `in/c-alberto-gomez` y "GitHub" con `@bettogamer`; en una fila en el computador y una debajo de otra en el teléfono. Cada tarjeta entera es un enlace: abre un correo para esa dirección, el perfil de LinkedIn o `https://github.com/bettogamer`. Son los únicos enlaces de contacto entre la cabecera y el pie: los tres de texto de P1 desaparecen | walk |
| C6 | Al final de la página el visitante ve un pie de fondo algo más oscuro con tres columnas en el computador, una debajo de otra en el teléfono: "Carlos Gomez" con "Senior Mobile Engineer · iOS & Android"; "Site" con "Home" y "Contact"; "Elsewhere" con "LinkedIn ↗" y "GitHub ↗". Debajo de una línea, "© 2026 Carlos Gomez". Todos los enlaces funcionan | walk |
| C7 | La portada, puesta al lado de `https://poteto.fyi/` a 1440 y a 390 px, comparte los colores y medidas de la sección Referencia del plan, el ancho del contenido (1104 px en el computador, márgenes de 16 px en el teléfono) y los títulos en serif negrita. Nada se corta ni obliga a desplazarse hacia los lados, nada se anima y no se descarga ninguna fuente | walk |

## Out

<!-- bstack:out -->
- Contenido nuevo sobre el dueño: cifras, logros y proyectos destacados: P3.
- Enlaces de navegación a CV, proyectos, bstack y escritos, y sus contadores: cada uno en la fase de su página.
- El selector de idioma que la referencia tiene en la cabecera: P7.
- El icono de la pestaña (nota N1): P6.
- La etiqueta sobre el título y los botones bajo el resumen que tiene la referencia: no hay contenido propio para ellos; se propone para P3.

## Decisions

<!-- bstack:decisions -->
| ID | Decision | Answer | By | Criteria |
|---|---|---|---|---|
| D1 | Qué lleva la navegación mientras solo hay una página | "Home" y "Contact", que baja a las tarjetas de la misma portada, 2026-12-24 | owner | C1, C2, C3 |
| D2 | Qué va en las tarjetas, si no hay contenido nuevo | Los tres contactos con el dato escrito; así se ve el correo y se resuelve la nota N2, 2026-12-24 | owner | C5 |
| D3 | Qué dice la identidad de la cabecera | "CG", "Carlos Gomez" y "@bettogamer", 2026-12-24 | owner | C1, C3 |
| D4 | Cuándo llega el icono de la pestaña | En P6, como dice el plan, 2026-12-24 | owner | internal |
| D5 | Qué serif llevan los títulos | Georgia primero y después las del sistema: es la que pinta la referencia en Windows, comparado con capturas | agent | C4, C7 |
| D6 | A qué ancho se pliega la navegación | Por debajo de 1024 px, como la referencia | agent | C1, C3 |
| D7 | Dónde queda LinkedIn en el teléfono | Dentro del menú: la referencia también lo quita de la cabecera y no cabe con holgura | agent | C3 |
| D8 | Cómo se abre el menú | Empuja la página en vez de taparla, como la referencia; Escape y elegir un enlace lo cierran | agent | C3 |
| D9 | Textos nuevos del pie y títulos de sección | "Contact", "Site", "Elsewhere" y "© 2026 Carlos Gomez"; el correo no se repite en el pie | agent | C5, C6 |
| D10 | Ancho de la columna de P1 (768 px) | Lo sustituye el de la referencia: 1104 px de contenido, con el resumen en 768 px como máximo para que se lea bien | agent | C4, C7 |
| D11 | Detalles de la cabecera que el plan no fija | "@bettogamer" en `#57534e` (la referencia usa un gris más claro) y el cuadro "CG" sin el punto naranja de la referencia | agent | C1 |
| D12 | Dónde se abre LinkedIn | En la misma pestaña, como en P1 | agent | C1, C5 |
| D13 | Dónde viven los enlaces que comparten cabecera, menú y pie | En `src/data/site.ts` (`data-shape-first`), con nombres en camelCase | agent | internal |
| D14 | Convenciones del código | Componentes en `src/components/`, en PascalCase; la cabecera va en `PageLayout`, así toda página la recibe; colores nuevos como tokens `surface`, `surface-muted`, `muted`, `line` y `line-strong`; "↗" no se lee en el lector de pantalla | agent | internal |
| D15 | Qué va en el tono apagado y hasta dónde llega la cuadrícula | Solo el resumen va apagado, el titular sigue en negro; la cuadrícula cubre el bloque de arriba, a todo el ancho y con una línea fina debajo, como la referencia | agent | C4 |
| D16 | Cómo se arma cada bloque de la página | Una `<section>` con su propio contenedor, del mismo ancho que la cabecera; la cuadrícula es la utilidad `bg-grid` y la serif el token `--font-serif` | agent | internal |
| D17 | Medidas y comportamiento de las tarjetas que la spec no fija | En fila desde 1024 px, el mismo ancho de D6, y apiladas por debajo; el dato en 18 px seminegrita; al pasar el ratón se oscurece el borde; sin "↗"; el dato se parte si no cabe, con el texto muy agrandado | agent | C5 |
| D18 | Convenciones de las secciones | Título de sección en `h2` serif, 24 px en el teléfono y 30 px en el computador; las tarjetas se escriben en la página, sin componente propio | agent | internal |
| D19 | Cómo llega la página a "Contact" | Salta sin animación al comienzo de la sección, con aire sobre el título; el hueco de la cabecera va en lo que puede quedar debajo de ella, no en `<html>`, donde movía la página al pasar el foco a la propia cabecera: 72 px (`calc(4rem + 8px)`: crece con el texto del navegador, como la cabecera) en los enlaces de `main` y del pie, una vez en `global.css` (`easy-to-trace`), y 64 px en cada sección que es ancla (`scroll-mt-16`). Un botón o un campo nuevo en `main` se suma a esa regla. El ancla es el `id` de la sección, en inglés y minúsculas | agent | C2 |
| D20 | Detalles del menú del teléfono | Botón de 36 px con tres líneas que pasan a una X; "Home" en negro también en el menú; Escape lo cierra esté donde esté el foco, y también cualquier enlace que salte dentro de la página (con `#` en su dirección), como el "Contact" del pie; los que salen del sitio desde la página lo dejan abierto. Se quita en toda la página el ajuste automático del desplazamiento del navegador (`overflow-anchor`): con él, el menú tapaba la página en vez de empujarla | agent | C3 |
| D21 | Convenciones de la parte con JavaScript | El script va en el `.astro` de su componente; el estado vive en el `hidden` del menú y una sola función escribe lo que oye el lector de pantalla; los iconos son SVG dentro del HTML | agent | internal |
| D22 | Detalles del pie que la spec no fija | Fondo `surface-muted` al 60 %, el valor de la referencia; tres columnas desde 768 px, como la referencia, y no desde los 1024 px de D6 y D17; enlaces en la misma pestaña; el año es texto fijo | agent | C6 |
| D23 | Convenciones del pie | `SiteFooter.astro` en `PageLayout`, así toda página lo recibe; cada columna de enlaces es un `<nav>` con el nombre de su título; la dirección de GitHub y el titular pasan a `src/data/site.ts` (`data-shape-first`) | agent | internal |
| D24 | Color de la referencia que la portada aún no usa | El acento suave `#fff7ed` queda como token `accent-soft`, porque el plan pide los colores de la Referencia como tokens; `accent-hover` tampoco tiene uso por ahora | agent | C7 |
| D25 | Qué cuida la prueba de navegador nueva | `navigation.spec.ts`: ir a "Contact" y volver a "Home", con el menú y Escape en el teléfono, en una ventana de 500 px de alto; también que volver con Shift+Tab deja ver entera cada tarjeta y no mueve la página al llegar a la cabecera, que el "Contact" del pie cierra el menú, y que con el texto del navegador a 20 y 24 px nada queda tapado ni obliga a desplazarse hacia los lados; el resto del teclado lo prueba el recorrido | agent | C1, C2, C3 |
| D26 | Cuánto hueco se guarda para la cabecera con el menú abierto | Un valor fijo de 212 px (`calc(12.75rem + 8px)`) en CSS, en los mismos enlaces de D19, que lee el `hidden` del menú (`easy-to-trace`), en vez de medir la cabecera con JavaScript; un enlace más en el menú obliga a subirlo, y la prueba del foco lo avisa | agent | C2, C3 |
