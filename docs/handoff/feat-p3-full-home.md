Next session: open-pr

## Said and not written

- Nada nuevo en esta sesión: el dueño solo la abrió. Lo que dijo antes sigue en `docs/handoff/main.md`, "Said and not written" (un "sí" no vale como permiso de push: su mensaje tiene que decir "push").

## Waiting for the owner

- Subir la rama `feat/p3-full-home` y abrir el pull request: hace falta su "push".
- N1: recomiendo arreglarla antes del pull request, como una rebanada (margen de desplazamiento abajo en los enlaces del contenido).
- N2: recomiendo que se quede; la corrige él en GitHub, como dice "Out" de la spec.
- N3: recomiendo que se quede en P3 y poner "↗" en las tarjetas de LinkedIn y GitHub en un cambio aparte, porque C6 pide que las tarjetas de contacto sigan como en P2.
- D19 de la spec: solo el número va en grande y la unidad pequeña al lado; la spec decía la cifra entera. Recomiendo dejarlo; que lo mire en la página.
- Entre secciones hay unos 128 px en el computador (se suman dos rellenos) y en el teléfono la tarjeta de GitHub parte la línea con un "·" al comienzo. Lo vieron tres constructores; la lectura de diseño no lo anotó. Recomiendo dejarlo salvo que le moleste al verlo.
- El tercer logro del CV trae una coma rara ("review step, that my last iOS team used") y dice "open-source", que D5 y D8 evitan para bstack. Se copió tal cual; si lo cambia, primero en el CV.
- Esta sesión corrió en Fable 5.2 y no en opus, y los constructores con su modelo por defecto: se le avisó al empezar y no respondió.
- Lo demás de `docs/handoff/main.md`, "Waiting for the owner", sigue abierto, salvo subir `main`.

## Not verified

- Todo se vio solo en Chrome de este Mac: ni Safari, ni Firefox, ni un teléfono, ni un lector de pantalla.
- Que `main` ya está subido: `main` y `origin/main` coinciden en esta copia, sin haber hecho `git fetch`.
- C6 no pidió código: un constructor comparó con `main` y el recorrido con el sitio publicado; ninguna prueba fija lo de "sin animaciones ni fuentes".
- Las tres direcciones de GitHub respondieron 200 el 2026-12-24; la prueba `full-home.spec.ts` sustituye GitHub y no lo comprueba.
- El 4.8/5 y la cuenta de 5 repositorios públicos no se volvieron a mirar al construir.
- Los cambios de las recetas en `59de212` y `915532a` no los leyó ningún revisor (la revisión cerró en `4d7f1cc`).

## Before touching

- Node 24 no es el de por defecto: `export PATH="$HOME/.nvm/versions/node/v24.24.0/bin:$PATH"` antes de los scripts de bstack y de npm.
- La evidencia del recorrido está en `.git/bstack/proof/20261225-030538-211238ab`, solo en esta máquina.
- Arreglar N1 cambia el código: vuelve a `build-from-spec` como rebanada, y después el check, `build.js close` y un recorrido nuevo, porque la entrega pide que todo esté cerrado sobre el código que sube.
- Fusionar el pull request publica el sitio; solo el dueño lo pide. En `gh` tiene que estar activa `bettogamer`.
- Sigue valiendo "Before touching" de `docs/handoff/main.md`.
