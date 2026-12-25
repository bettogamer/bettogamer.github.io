Next session: prove-it-works

## Said and not written
- El dueño pidió seguir con el code review en cuanto cerrara el build. No dijo nada más en esta sesión: ni sobre los textos, ni sobre las imágenes, ni sobre el icono.

## Waiting for the owner
- S1 de la revisión de P6 (la línea de ciudad, el nombre y el puesto están escritos otra vez en `scripts/draw-share-images.ts`): recomiendo pasarlos a `owner.ts` en el mismo cambio aparte de S1 de P4.
- D25 de la spec: el icono del teléfono tiene las esquinas rectas, porque el teléfono las redondea, y C3 dice "el mismo dibujo". Recomiendo dejarlo así.
- Lo que ya esperaba respuesta en `docs/handoff/main.md` sigue igual, con N2, N10, N11, N13, N19 y N20.

## Not verified
- El icono en una barra de pestañas real: solo se vio ampliado, en Chrome sin ventana, sobre una barra clara y una oscura. Tampoco en Safari, en Firefox ni en la pantalla de inicio de un teléfono.
- Que la consola quede limpia por el icono: Chrome sin ventana puede no pedir `/favicon.ico` por sí solo. Lo firme es que responde 200.
- C6: el hover y el foco no se compararon estado por estado con el sitio publicado.
- El inspector de LinkedIn y un validador externo de datos estructurados: solo leen la dirección pública, así que van después del merge (D15 para LinkedIn).
- Los commits de recetas posteriores a la apertura de la revisión no los leyó ningún revisor; son solo texto de `.claude/skills/`.

## Before touching
- La rama está solo en este Mac, y `main` lleva sin subir el commit de la spec (c3e09d8): el pull request lo incluirá si `main` no se sube antes.
- Una página `404.html` haría fallar las pruebas `P6 C7`: la fase que la traiga decide la excepción.
- El CSS publicado lleva una regla sin uso, `.text-wrap`: parece venir de que Tailwind lee `scripts/`. No cambia ninguna página.
- `build.js --status` termina con código 1 mientras el build está abierto: no es un fallo.
- Las trampas de `docs/handoff/main.md` (Node 24, el teléfono en los PDF de `../CV`, la cuenta activa de `gh`) siguen valiendo.
