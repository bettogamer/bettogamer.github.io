# Plan - El sitio como lugar del trabajo

Objetivo: que quien abra `https://bettogamer.github.io` vea el trabajo de Betto antes que su
currículum: lo que hizo, lo que hace y lo que hará, y sus publicaciones desde la primera. Cuando el
dueño publique algo, ya tiene su sitio y el agente sabe dónde va.

Sigue a `docs/plan/plan-sitio-personal.md`, que construyó P1 a P6 y guarda la referencia (colores y
medidas de poteto.fyi) y las decisiones D1 a D13. De ellas, D1 y D3 quedan reemplazadas por D14;
las demás siguen en pie.

## Referencia

Lo que se midió de la estructura de poteto.fyi el 2027-01-01: el sitio se ordena por lo producido y
no por la persona. La navegación es una sección por tipo de contenido, cada una con su contador
(Prompts 39, Articles 8); la portada dice en una línea quién es y enseña una tarjeta por sección,
una clínica y dos diagramas del método; no tiene currículum ni página "sobre mí".

## Decisiones

<!-- bstack:decisions -->
| # | Decisión | Quién decide | Respuesta |
|---|----------|--------------|-----------|
| D14 | Qué tipo de sitio es (reemplaza D1 y D3) | owner | El lugar donde vive su trabajo, ordenado por lo producido; no una carta para conseguir empleo, 2027-01-01 |
| D15 | Qué pasa con `/cv` | owner | Se queda con su PDF, última en la navegación; la portada no lleva nada del currículum, 2027-01-01 |
| D16 | Secciones sin contenido | owner | Se muestran desde ya, con contador en cero y un aviso, 2027-01-01 |
| D17 | Cómo se ordenan las publicaciones | owner | Una sola sección Writing con filtro por tipo (post, artículo), 2027-01-01 |
| D18 | Cómo vive una publicación en el sitio | owner | El post corto, en una ficha con su texto, fecha y enlace al original; el artículo largo, entero en su propia página, 2027-01-01 |
| D19 | Idioma de las publicaciones | owner | Inglés, 2027-01-01 |
| D20 | Cómo se ve lo que hace y lo que hará | owner | Un estado por proyecto (en curso o finalizado), filtro en `/projects` y un bloque en la portada, 2027-01-01. Decía publicado, en curso y siguiente: se corrigió al definir P8, y "siguiente" se agrega cuando un proyecto lo lleve |
| D21 | Dónde vive lo que genera los posts | owner | En un proyecto nuevo y privado; este sitio solo recibe lo ya publicado, 2027-01-01 |
| D22 | Cuándo llega el español | owner | Después de la reestructura, 2027-01-01 |
| D23 | Qué más se toma de poteto.fyi | owner | La fecha de "actualizado al", el método en un diagrama y el vocabulario, 2027-01-01 |
| D24 | Orden tras la portada | agent | Los proyectos antes que los posts: ya tienen contenido y los posts aún no, 2027-01-01 |
| D25 | Dónde se escriben las fases | agent | En este archivo, con los números seguidos desde P7: el plan anterior no admite nueve fases más, 2027-01-01 |

## Fuera de alcance

- El proyecto que genera los posts (ideas, borradores, la voz del dueño): D21.
- Las secciones de poteto.fyi sin contenido propio: entrevistas y charlas, lecturas, cifras, fuentes.
- En las publicaciones: filtro por tema, orden por likes, likes y vistas, comentarios, buscador.
- Una página `/now` y una página propia por proyecto.
- Traducir al español las publicaciones, `/bstack` y `/glossary`.
- Lo que ya estaba fuera: dominio propio, modo oscuro, animaciones, analítica, formulario de
  contacto, vistas previas por pull request, publicar del repositorio CV algo más que el currículum.

## Fases

Signed: 2027-01-01

<!-- bstack:phases -->
| ID | Fase | Estado | Qué se ve |
|----|------|--------|-----------|
| P7 | Portada y navegación del trabajo | verified | La portada es el índice del trabajo, con una tarjeta por sección y la fecha de actualización; la navegación lee Home · Projects 6 · Writing 0 · CV y `/writing` abre con su aviso |
| P8 | Estado de los proyectos | verified | Cada proyecto dice si está en curso o finalizado; `/projects` filtra por estado y por tipo, y la portada muestra lo que está en curso |
| P9 | Posts en Writing | verified | `/writing` lista los posts en fichas con enlace al original, el contador de la navegación sube y la portada muestra el último |
| P10 | Página de bstack | planned | `/bstack` explica qué es, lista sus skills y enseña cómo instalarlo |
| P11 | El método en un diagrama | planned | En la portada, un diagrama de cómo va un cambio de la spec a la entrega; al elegir un paso se lee qué pasa en él |
| P12 | Vocabulario del método | planned | `/glossary` lista los términos del método, cada uno con qué significa y cómo se usa |
| P13 | Artículos | planned | El primer artículo se abre en su página con índice lateral, sale en `/writing` y `/feed.xml` lo incluye |
| P14 | Clínica en la portada | planned | En la portada se elige un problema de trabajar con agentes y aparece el skill de bstack que lo resuelve, con botón de copiar |
| P15 | Español | planned | El selector EN/ES lleva a `/es/` y portada, proyectos y CV se leen en español |

<!-- bstack:verdicts -->
| Fecha | Fase | Cliente | Veredicto | Commit |
|-------|------|---------|-----------|--------|
| 2027-01-01 | P7 | sitio publicado, bettogamer.github.io (dispositivo no dicho) | pass | c52761a |
| 2027-01-01 | P8 | sitio publicado, bettogamer.github.io (dispositivo no dicho) | pass | 970ea6d |
| 2027-01-02 | P9 | Chrome de este Mac: construcción de muestra en local y sitio público | pass | 73b0733 |

## P7 - Portada y navegación del trabajo

- Qué se ve: la portada abre con qué construye Betto y una tarjeta por sección con su contador
  (Projects 6, Writing 0), la fecha de "actualizado al" y los proyectos destacados; ya no muestra
  la píldora de disponibilidad, el resumen del currículum, las cifras en años ni los logros. La
  navegación lee Home · Projects 6 · Writing 0 · CV, y `/writing` abre con un aviso de que aún no
  hay nada publicado.
- Dentro: la portada, los contadores y el orden nuevo de la cabecera y del pie, la página
  `/writing` vacía, la fecha.
- Fuera: el estado de los proyectos, las fichas de posts, cambios en `/cv` y en `/projects`.
- Incierto: el texto nuevo de la portada y si cambian el título de la pestaña y la imagen para
  compartir, que dicen "Senior Mobile Engineer" (los redacta el dueño en la spec); si "Contact"
  sale de la navegación y el contacto queda al pie (propuesto, sin respuesta); de qué sale la fecha
  (el último cambio de contenido o la construcción); si la cabecera con contadores cabe en el
  ancho de escritorio, que se mide. Si no cabe en una sesión, `/writing` vacía pasa a P9.

## P8 - Estado de los proyectos

- Qué se ve: cada tarjeta de `/projects` dice si el proyecto está en curso o finalizado; un filtro
  por estado, que se combina con el de tipo, deja a la vista solo los de ese estado; la portada
  muestra los que están en curso en lugar de los destacados.
- Dentro: la lista de proyectos que eligió el dueño, con Barebone y Briefly y sin craft ni Pronóstico
  Mundial 2026; el estado en los datos de los proyectos, su etiqueta en la tarjeta, el filtro, el
  bloque de la portada.
- Fuera: una página por proyecto, una página `/now`, fechas o historial de cada proyecto.
- Incierto: nada; lo resolvió la spec, `docs/specs/p8-estado-de-los-proyectos.md`.

## P9 - Posts en Writing

- Qué se ve: `/writing` lista los posts en fichas con su texto, su fecha, la red donde salieron y
  el enlace al original; el filtro separa posts de artículos; el contador de la navegación coincide
  con lo publicado; la portada muestra el último post.
- Dentro: la colección de publicaciones, con un archivo por post; la ficha; el filtro por tipo; el
  bloque de la portada; en la receta de construcción, cómo se añade un post.
- Fuera: lo que "Fuera de alcance" lista para las publicaciones; la página de artículo (P13).
- Incierto: si al abrir la fase no hay ningún post publicado, se prueba con uno de muestra que no
  se publica; si el enlace de la esquina pasa de LinkedIn a X (D10 del plan anterior), que el dueño
  decide cuando publique en X.

## P10 - Página de bstack

- Qué se ve: `/bstack` explica qué es bstack y para quién, lista cada skill con una línea de qué
  hace y enseña el comando de instalación con botón de copiar; la navegación enlaza a la página.
- Dentro: la página, los datos de los skills, el botón de copiar.
- Fuera: la documentación completa de cada skill, sus principios y errores frecuentes (se enlaza
  al repositorio).
- Incierto: si la lista de skills se genera desde el repositorio de bstack al construir o se
  escribe a mano; se decide en la spec tras medir cuánto cambia.

## P11 - El método en un diagrama

- Qué se ve: una sección de la portada dibuja cómo va un cambio con bstack, de la spec a la
  entrega; al elegir un paso aparece qué pasa en él y qué skill lo hace, con enlace a `/bstack`.
- Dentro: los datos de los pasos, el diagrama, el detalle del paso elegido.
- Fuera: un segundo diagrama, la versión en español.
- Incierto: qué pasos lleva y con qué texto (lo redacta el dueño con el agente en la spec); si se
  dibuja con HTML y CSS como los de la referencia o necesita SVG, que se mide.

## P12 - Vocabulario del método

- Qué se ve: `/glossary` lista los términos del método (spec, walk, proof, recipe y los demás),
  cada uno con qué significa y cómo se usa; la página de bstack y el pie enlazan a ella.
- Dentro: los datos de los términos, la página, los enlaces.
- Fuera: buscador, enlaces automáticos a cada término desde otras páginas.
- Incierto: la lista de términos y su redacción en inglés; salen de las recetas del proyecto y los
  aprueba el dueño en la spec.

## P13 - Artículos

- Qué se ve: el primer artículo se abre en su propia página con índice lateral, aparece en
  `/writing` bajo el tipo artículo y `/feed.xml` lo incluye.
- Dentro: los artículos en Markdown, la página de artículo, el feed.
- Fuera: línea de tiempo, etiquetas, comentarios.
- Incierto: el tema y el texto del primer artículo; los pone el dueño.

## P14 - Clínica en la portada

- Qué se ve: una sección de la portada con una lista de problemas al trabajar con agentes; al
  elegir uno aparece el skill de bstack que lo resuelve, su explicación y un botón que copia el
  texto para invocarlo.
- Dentro: los datos de la clínica, la sección con sus pestañas, el aviso de copiado.
- Fuera: una página `/fix` aparte, enlaces profundos a cada problema.
- Incierto: la lista de problemas y sus recetas; la redacta el dueño con el agente en la spec.

## P15 - Español

- Qué se ve: el selector EN/ES de la cabecera lleva de la portada, los proyectos y el CV a su
  versión en `/es/`, que se lee completa en español; el navegador recibe el idioma alterno.
- Dentro: las traducciones de las tres páginas y de la plantilla común, el selector, los enlaces
  alternos por idioma.
- Fuera: traducir las publicaciones, `/bstack` y `/glossary`; detectar el idioma del navegador.
- Incierto: si el diagrama y la clínica de la portada se traducen o quedan en inglés; lo decide el
  dueño en la spec.
