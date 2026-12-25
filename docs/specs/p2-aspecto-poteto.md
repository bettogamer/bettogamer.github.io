# La portada con el aspecto de poteto.fyi

Spec: approved 2026-12-24 20:16 · criteria 5d6b42e1adef
Landed: 2026-12-25 · https://github.com/bettogamer/bettogamer.github.io/pull/2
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
| D11 | Cómo abren los enlaces externos | En la misma pestaña, como los de P1 | agent | C1, C5, C6 |
| D12 | Tono de "@bettogamer" en la cabecera | El apagado `#57534e`: el gris más claro de la referencia no está en el plan | agent | C1 |
| D13 | Dónde se definen los enlaces que comparten cabecera, menú, tarjetas y pie | Una sola vez, en `src/data/links.ts` (`data-shape-first`) | agent | internal |
| D14 | Convenciones del código | Componentes en `src/components/` con PascalCase; colores `surface`, `surface-2`, `muted` y `line`; foco con contorno de tinta de 2 px; la flecha "↗" no la lee el lector de pantalla | agent | internal |
| D15 | Desde qué ancho van las tarjetas en una fila | 1024 px, como D6: a 640 px el correo no cabe en tres columnas | agent | C5 |
| D16 | Aspecto del dato y de la tarjeta al pasar | El dato en monoespaciada y tono apagado; al pasar, el borde se oscurece como en el botón de LinkedIn | agent | C5 |
| D17 | Convenciones de las secciones | `<section id>` con el ancho y los márgenes de D10; los contactos y su orden, en `contactLinks` (`data-shape-first`) | agent | internal |
| D18 | Cómo se evita que la cabecera tape el destino de un enlace | 72 px de margen de desplazamiento puestos una vez en `<html>`, en `PageLayout.astro`: vale para toda página y ancla; si cambia el alto de la cabecera, cambia también | agent | C2 |
| D19 | Cómo baja la página a "Contact" | De golpe, sin desplazamiento suave: el sitio no lleva animaciones | agent | C2 |
| D20 | Cómo empuja el menú con la página ya bajada | Sin el anclaje de desplazamiento del navegador en `<html>`: con él, Chrome compensa y el menú tapa el texto | agent | C3 |
| D21 | Detalles del menú | Escape lo cierra esté donde esté el foco; el icono pasa de tres líneas a una cruz; la página actual va en negro, como en el computador. Sin JavaScript el botón no hace nada y quedan las tarjetas | agent | C3 |
| D22 | Convenciones del menú | El script de un componente va en su mismo `.astro`; abierto o cerrado cambia solo en `setMenuOpen`; la página actual se calcula una vez para las dos navegaciones (`domain-in-one-place`) | agent | internal |
| D23 | Cómo se evita que el foco en la cabecera mueva la página | Los elementos de la cabecera anulan para sí los 72 px de D18, que se queda; el valor vive en `PageLayout.astro` y en `SiteHeader.astro`, y se cambian juntos | agent | C2, C3 |
| D24 | Hasta dónde llega la cuadrícula | Solo la sección de apertura, a todo el ancho y cerrada por una línea, como la referencia; Contact queda liso | agent | C4, C7 |
| D25 | Qué lleva el tono apagado en la portada | Solo el resumen; el titular sigue en tinta | agent | C4 |
| D26 | Tamaños de la portada | Los de la referencia: título de 30 y 48 px en negrita, resumen de 16 y 18 px (teléfono y computador) | agent | C4, C7 |
| D27 | Convenciones de la portada | La lista de D5 es el token `--font-serif`; la cuadrícula, la utilidad `faint-grid`, las dos en `global.css` | agent | internal |
| D28 | Medidas del pie | Las de la referencia, con tres columnas desde 768 px como ella. Se aparta en tres cosas: enlaces de 24 px de alto para tocarlos mejor, el copyright en el tono apagado y sin margen extra encima | agent | C6, C7 |
| D29 | El año del copyright | Se actualiza solo: es el año en que se publica el sitio, y cambia con la primera publicación de cada año. El "2026" de C6 es el de este año, 2026-12-24 | owner | C6 |
| D30 | Dónde se definen el nombre y el titular | Una sola vez, en `src/data/owner.ts`; los enlaces de "Elsewhere", en `elsewhereLinks` (`data-shape-first`) | agent | internal |
| D31 | Diferencias con la referencia que se dejan | El interlineado del título y del cuerpo es el de Tailwind (D26 vale para el tamaño de letra); la navegación queda unos 19 px a la derecha del centro exacto, repartida como en la referencia; en Mac la referencia pinta Songti SC y aquí Georgia (D5) | agent | C1, C7 |
| D32 | Colores de la Referencia sin uso todavía | `line-strong` y `accent-soft` quedan como tokens: el plan pide los colores de la Referencia en esta fase | agent | C7 |
| D33 | Cómo se ve el foco con el menú del teléfono abierto | El contenido suma a los 72 px de D18 el alto del menú, que `setMenuOpen` mide al abrirlo y cerrarlo; los enlaces de la cabecera no lo suman, para no mover la página (D23) | agent | C2, C3 |
