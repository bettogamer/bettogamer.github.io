# Los posts de Betto se leen en `/writing`, con su enlace al original, y el último sale en la portada

Spec: approved 2027-01-01 22:52 · criteria 6e353112eef1
Landed: 2027-01-02 · https://github.com/bettogamer/bettogamer.github.io/pull/10
Phase: P9

Hoy `/writing` solo dice "Nothing published yet" y el sitio no tiene dónde poner un post: el día que
Betto publique en LinkedIn, ese texto viviría solo allí, donde casi nadie lo lee sin iniciar sesión.
Con este cambio el sitio ya tiene ese lugar: cada post es un archivo, y al añadirlo sale su ficha en
`/writing` con el texto entero, la fecha y el enlace al original, sube el contador y la portada lo
enseña como el último. Todavía no hay ningún post publicado, así que el cambio se prueba con dos de
muestra que no se publican, y el sitio público sigue como está hasta el primero de verdad.

## Criteria

<!-- bstack:criteria -->
| ID | Criterion | Proven by |
|---|---|---|
| C1 | El visitante abre `/writing` en la construcción de muestra, a 1440 y a 390 px, y bajo el título "Writing" y su línea de siempre ve dos fichas, una debajo de otra y al ancho de la página: primero la del 2026-12-28 y después la del 2026-12-10. Cada ficha lleva arriba la etiqueta "Post", su fecha escrita así, 2026-12-28, y el enlace "View on LinkedIn ↗"; debajo, el texto entero del post, con sus párrafos y saltos de línea como salieron, las direcciones que nombra como enlaces y los hashtags como texto. No lleva título, imagen ni cifras. En el computador el texto se queda en una columna de lectura, de no más de unos 80 caracteres por línea. El aviso "Nothing published yet. The first post will appear here." ya no está | walk |
| C2 | El visitante pulsa "View on LinkedIn ↗" en la ficha del 2026-12-28 y el navegador pide la dirección del original de ese post; en la del 2026-12-10, la del suyo. Un enlace dentro del texto abre la dirección que el texto nombra | walk |
| C3 | Sobre las fichas de `/writing` el visitante ve una fila de botones con su rótulo "Type" a la vista: "All (2)", "Posts (2)" y "Articles (0)". Al abrir, "All (2)" va en negro y la línea dice "Showing 2 of 2". Elige "Posts (2)": siguen las dos fichas y "Showing 2 of 2". Elige "Articles (0)": no queda ninguna ficha, la línea dice "Showing 0 of 2" y donde iban las fichas lee "No articles yet.". Vuelve a "All (2)": el aviso desaparece y salen las dos. Hay siempre un botón elegido, y solo uno; las cifras de los botones no cambian al filtrar | walk |
| C4 | Solo con el teclado, el tabulador pasa por los tres botones del filtro y después, ficha por ficha, por su enlace al original y por los enlaces de su texto, con el foco visible; Intro o Espacio elige un botón y el foco se queda en él. A quien usa un lector de pantalla la fila se le presenta como el grupo "Filter by type", con el botón elegido como pulsado; cada elección le anuncia la línea de la cuenta, también cuando la cifra es la misma que antes (de "All (2)" a "Posts (2)"); y cada enlace al original se le anuncia con la fecha de su post, "Post of 2026-12-28 on LinkedIn". Elegir no cambia la dirección, y al recargar vuelven las dos fichas y "All (2)" | walk |
| C5 | En la construcción de muestra la navegación de las cuatro páginas lee Home · Projects 6 · Writing 2 · CV, igual en el menú del teléfono, con "Writing 2" marcada en `/writing`. La tarjeta de sección de la portada dice Writing 2 y, debajo, "Short posts and longer articles" donde decía "Posts and articles. Nothing published yet" | walk |
| C6 | El visitante abre la portada de la construcción de muestra a 1440 y a 390 px y, debajo de "In progress" y sus cuatro tarjetas, ve "Latest post" con el enlace "All writing →" a su derecha, que lleva a `/writing`, y una sola ficha: la del 2026-12-28, con la misma etiqueta, fecha, enlace al original y texto entero que en `/writing`. La del 2026-12-10 no está en la portada | walk |
| C7 | En `/` y en `/writing` de la construcción de muestra, a 1440 y a 390 px, y a 390 px con el texto al 200 %, nada se corta ni hay scroll lateral. La ficha del 2026-12-10, cuyo texto tiene 3.000 caracteres, se lee entera, sin recorte ni botón para desplegarla; una palabra de 60 caracteres sin espacios baja de línea dentro de la ficha; y la etiqueta, la fecha y el enlace de arriba bajan de línea cuando no caben | walk |
| C8 | En la construcción que se publica, que no lleva los posts de muestra, el visitante ve lo mismo que hoy, a 1440 y a 390 px: `/writing` con "Nothing published yet. The first post will appear here.", sin fichas ni filtro; Writing 0 en la navegación, en el menú del teléfono y en la tarjeta de la portada, con "Posts and articles. Nothing published yet"; y la portada termina en "In progress", sin "Latest post" | walk |
| C9 | El HTML de `/writing` de la construcción de muestra contiene las dos fichas, ninguna oculta, y no muestra el aviso "No articles yet.": quien llega sin JavaScript las lee todas. Su descripción para buscadores y para compartir es "Writing by Carlos Gomez: short posts and longer articles, in one place. Each post keeps its text, its date and a link to where it first went out."; sin publicaciones sigue siendo la de hoy | integration |
| C10 | Añadir el archivo de un post como dice la receta de construcción, sin tocar nada más, saca su ficha en `/writing` en el lugar que le da su fecha; sube en uno el contador de Writing de la navegación, del menú del teléfono y de la tarjeta de la portada, y las cifras de "All" y de "Posts"; y, si es el más reciente, lo pone en "Latest post" de la portada en lugar del anterior. La fecha se ve como se escribió en el archivo, sea cual sea la zona horaria de quien construye, y el commit que añade el post mueve la fecha "Updated" de la portada | integration |
| C11 | Un archivo de post al que le falta la fecha, la red, el enlace o el texto, con una fecha que no es un día real (2027-02-30), con una red que no es LinkedIn o con un enlace que no es una dirección `https://`, detiene la construcción con un mensaje que nombra el archivo y lo que falla: no se publica una ficha a medias | integration |

## Out

<!-- bstack:out -->
- El primer post real: lo añade el dueño cuando publique, con la receta de construcción; hasta entonces el sitio público no cambia (D2).
- Un título, una imagen o un video en la ficha: no se guardan (D4); la imagen y el video se ven en el original.
- Filtro por tema, orden por likes, likes y vistas, comentarios y buscador: "Fuera de alcance" del plan.
- La página de un artículo, la ficha de un artículo en `/writing` y `/feed.xml`: P13.
- X como red de un post, y si el enlace de la esquina pasa de LinkedIn a X (D10 del plan anterior): lo decide el dueño cuando publique en X.
- Un post que sale en dos redes a la vez: se decide con lo anterior; hoy un post tiene una red y un enlace.
- Una dirección propia por post, como página o como ancla: fuera del plan.
- El proyecto que genera los posts, y traerlos solos desde LinkedIn: D21 del plan; aquí llegan ya publicados y a mano.
- Las imágenes para compartir: no dicen cuántas publicaciones hay, y siguen siendo ciertas.
- La franja de fondo bajo el pie en una página corta a 1440x900, que `/writing` vacía ya tiene (N28): ruta `fix`, con N10, N11, N13 y N20.

## Decisions

<!-- bstack:decisions -->
| ID | Decision | Answer | By | Criteria |
|---|---|---|---|---|
| D1 | Si el filtro entra ya, cuando los artículos llegan en P13 | Sí, ahora, con "Articles (0)" y su aviso: como lo firmó el plan y como D16 del plan, que enseña las secciones vacías, 2027-01-01. Que separa de verdad se ve en P13 | owner | C3 |
| D2 | Si hay algún post publicado que entre con este cambio | Ninguno todavía, 2027-01-01. Se construye y se prueba con posts de muestra que no se publican; el sitio público sigue en Writing 0, con su aviso, sin filtro y sin bloque en la portada, hasta el primer post real | owner | C8 |
| D3 | Cuánto texto enseña la ficha | Entero siempre, en `/writing` y en la portada, sin recorte ni botón: el sitio es la copia del post, 2027-01-01 | owner | C1, C6, C7 |
| D4 | Qué guarda un post además de texto, fecha, red y enlace (D18 del plan) | Nada más: ni título ni imagen, 2027-01-01 | owner | C1 |
| D5 | Con qué se prueba, si no hay posts | Con dos de muestra, los dos de LinkedIn y con direcciones de ejemplo: uno del 2026-12-28, corto, de dos párrafos con una dirección y un hashtag; otro del 2026-12-10, de 3.000 caracteres, el máximo de LinkedIn, con una palabra de 60 sin espacios. Viven con las pruebas, fuera de los posts del sitio: una construcción los lleva solo cuando se le pide, y la que se publica, nunca. La receta del recorrido dice cómo se pide | agent | C1, C8 |
| D6 | En qué orden van las fichas | Por fecha, la más reciente primero; dos del mismo día, por el nombre de su archivo | agent | C1, C10 |
| D7 | Qué fecha lleva un post | El día en que salió en la red, escrito a mano en su archivo, sin hora ni zona; se ve como la fecha "Updated" de la portada, 2026-12-28 | agent | C1, C10 |
| D8 | Cuántas redes tiene un post y cuáles hay | Una, con un enlace, como dice el contrato de la fase ("la red", "el enlace"), de una lista cerrada que hoy solo tiene LinkedIn | agent | C1, C11 |
| D9 | Qué forma tiene la ficha | Una por fila, como las de la referencia y no en la rejilla de `/projects`: un texto de 30 a 65 líneas no cabe en un tercio de la página. El enlace al original va arriba, junto a la fecha, y no al pie como en las tarjetas de proyecto: con el texto entero el pie puede quedar a 65 líneas | agent | C1 |
| D10 | Cómo se dice que es un post | Con la etiqueta gris "Post", igual que el tipo y el estado de un proyecto y sin color propio (D12 de P8): es lo que separa el filtro | agent | C1 |
| D11 | Cómo se ve el texto | Como salió: sus párrafos y saltos de línea, las direcciones como enlaces, y los hashtags y las menciones como texto, sin enlace | agent | C1, C2 |
| D12 | Cómo es el filtro | Una fila "Type" con las piezas y el comportamiento del filtro de `/projects`: cifras fijas, línea "Showing", la cuenta anunciada, la dirección sin cambiar. No sale mientras no hay publicaciones, como dejó P7 | agent | C3, C4, C8 |
| D13 | Qué dice un tipo sin publicaciones | "No articles yet.", con el estilo del aviso de `/projects` | agent | C3, C9 |
| D14 | Dónde va el último post en la portada | Debajo de "In progress", porque los proyectos van antes que los posts (D24 del plan), con el título "Latest post", el enlace "All writing →" y la misma ficha de `/writing`. Sin posts, el bloque no sale | agent | C6, C8 |
| D15 | Qué textos cambian con la primera publicación | El detalle de la tarjeta de sección pasa a "Short posts and longer articles" y la descripción de `/writing` a la de C9, de 145 caracteres, dentro de los 70 a 160 que pide C7 de P6. Los redactó el agente; el dueño los aprueba con esta spec | agent | C5, C9 |
| D16 | Cómo se distinguen los enlaces al original, que dicen todos "View on LinkedIn" | Cada uno se anuncia con la fecha de su post, "Post of 2026-12-28 on LinkedIn", como "bstack on GitHub" en las tarjetas de proyecto | agent | C4 |
| D17 | Qué pasa con un archivo de post mal escrito | La construcción se detiene y dice qué archivo y qué le falla, como ya hace cuando no puede leer la fecha "Updated" | agent | C11 |
| D18 | Si el archivo de un post cuenta para la fecha "Updated" | Sí: es contenido publicado, y vive donde esa fecha ya mira | agent | C10 |
| D19 | Si hace falta un prototipo | No: la referencia da la forma de la lista, y el filtro, las etiquetas y la cabecera de sección ya existen en el sitio. Las pantallas de hoy se miraron en capturas a 1440 y a 390 px | agent | internal |
| D20 | Cómo se pide la construcción de muestra | `SAMPLE_POSTS=1 npm run build` la escribe en `dist-sample/`, con los posts de `tests/sample-posts/` en lugar de los del sitio; `dist/` nunca los lleva. Cada construcción tiene su carpeta y su caché (`separate-shared-state`: sin la regla, la caché seguía en `node_modules/`, que las copias comparten) | agent | C1, C8 |
| D21 | Cómo se escribe un post | Un archivo `.md` en `src/content/posts/` con `date` entre comillas, `network` y `url`, y debajo el texto. El texto se lee como texto y no como Markdown, y Prettier no toca esos archivos. La forma de un post sale del esquema de la colección (`types-reject-impossible`: sin la regla sería una interfaz escrita a mano) | agent | C1, C10, C11 |
| D22 | Cómo se ve el texto en la ficha | En tinta, 14 px en el teléfono y 16 px desde `sm`, en una columna `max-w-lg`: la línea más larga medida a 1440 px tiene 79 caracteres | agent | C1 |
| D23 | Qué direcciones del texto son enlaces | Las que empiezan por `http://` o `https://`, subrayadas, sin la puntuación que las sigue; `github.com/x` a secas queda como texto | agent | C1, C2 |
| D24 | Qué dice la construcción cuando un post está mal escrito | En inglés, con la ruta del archivo: la fecha, "A real day, in quotes"; el enlace, "The address of the original, starting with `https://`"; el texto, "has no text under its fields". El texto vacío se rechaza donde el archivo pasa a ser un post (`validate-at-boundary`: sin la regla, la comprobación podía quedar en la ficha) | agent | C11 |
| D25 | Qué deja pasar | Cualquier dirección `https://`, no solo las de linkedin.com; y un archivo de esa carpeta que no acaba en `.md` no se lee ni avisa | agent | C11 |
| D26 | Cómo se coloca el bloque "Latest post" | Con el espacio de las secciones de `/cv` (`py-14 sm:py-16`), y la ficha suelta, no en una lista de una. El último post es el primero de `publications`, que ya viene ordenada; cuando P13 sume artículos habrá que tomar el primero que sea un post | agent | C6 |
| D27 | Dónde se decide el detalle de la tarjeta de Writing | En `navigation.ts`, junto a la cifra: depende solo de que no haya publicaciones | agent | C5 |
| D28 | Dónde vive el filtro de `/writing` | En un componente suyo, `PublicationFilter.astro`, sin tocar el de `/projects`: las clases de los botones y la línea de la cuenta quedan escritas en los dos. Los tipos y sus rótulos salen de `publicationTypes`, en `publications.ts` (`domain-in-one-place`: sin la regla serían una lista dentro del filtro) | agent | C3, C4 |
| D29 | Quién escribe "No articles yet." | Solo el programa de la página, y solo al elegir "Articles": un tipo sin publicaciones que no sea ese no puede darse hasta P13 | agent | C3, C9 |
| D30 | Con qué construcción corre la prueba de navegador | Con la de muestra, entera: sus textos fijos ("Writing 2") no cambian al añadir un post. El sitio sin posts lo miran la prueba de C10, en su HTML, y el recorrido de C8 | agent | C8, C10 |
| D31 | Qué números deja pasar la prueba que busca teléfonos en las páginas | 16 cifras seguidas o más: la dirección de un post de LinkedIn lleva 19 y un teléfono, 15 como mucho. Un post con un correo o con 7 a 15 cifras en su texto sigue deteniendo la publicación, a propósito | agent | C10 |
| D32 | Cómo se escribe la descripción de `/writing` | La frase común, una vez; solo su final depende de que haya publicaciones | agent | C9 |
| D33 | Dónde termina una dirección dentro del texto | Antes de la puntuación que la sigue y antes de una raya pegada a ella, larga (—) o corta (–); conserva un paréntesis que ella misma abre y cierra, como `.../Astro_(framework)`. Solo paréntesis redondos y a un nivel: corchetes, llaves y paréntesis anidados al final quedan fuera. Una dirección pegada con una raya corta sin codificar se corta ahí (B1 de la revisión) | agent | C2 |
| D34 | Cómo se evita que el texto de un post se lea como Markdown | La colección sigue leyendo los archivos con `glob`, pero guarda cada post sin lo que Astro renderiza ni las imágenes que esa lectura importa: un texto con `![alt](./missing.png)` se publica tal cual y no detiene la construcción. `deferRender` no basta. El cargador pasa a llamarse `post-files` (`easy-to-trace`: sin la regla sería una función `plainText(loader)` aparte, con un solo uso) (B2 de la revisión) | agent | C1 |
