Next session: build-from-spec, on opus

## Said and not written

- El dueño descartó crear una organización `betto-gomez`: se queda con `bettogamer.github.io` (D4 del plan).
- Pidió la segunda cuenta de GitHub fuera del historial: ningún documento, commit o pull request la nombra.
- Un "sí" no vale como permiso de push: el hook `no-push` pide que su mensaje diga "push".
- De las dos versiones de P2 eligió entregar la de este Mac. La de Windows queda en `origin/feat/p2-poteto-look-windows` (25 commits, termina en 2595b9f): no se fusiona ni se borra sin que lo pida.

## Waiting for the owner

- Subir `main`: tiene commits solo en este Mac (veredicto de P2, spec de P3, relevos). Publica el sitio sin cambios a la vista; hace falta su "push".
- Si la cuenta de X va en el sitio: el plan (D10) no la enlaza y la spec de P3 la deja fuera; se le preguntó y no respondió. Recomiendo dejarla fuera.
- En qué navegador y teléfono miró P2: se le pidió dos veces y no lo dijo; el veredicto dice "navegador no indicado".
- El arreglo de la letra agrandada del navegador que solo tiene la rama de Windows (e3d4bfe): recomiendo traerlo como un cambio aparte después de P3; no lo ha pedido.
- Con el menú del teléfono abierto, Av Pág se salta unos 94 px en una ventana de 500 px de alto: recomendé dejarlo; no respondió.
- Tres correcciones suyas fuera del sitio, en "Out" de la spec de P3: la descripción de bstack en GitHub, los componentes de craft en el CV y el enlace caído de Pronóstico Mundial en el CV.
- El respaldo `.git/before-account-rewrite.bundle` aún contiene el nombre de la segunda cuenta: recomiendo borrarlo; puede hacerlo cuando quiera.
- N2 se cierra en la máquina Windows, donde se registró: C5 de P2 la resuelve en 9b80aa2.

## Not verified

- Que el dueño pulsó la tarjeta de LinkedIn: dijo "P2 está bien" sin decirlo. El recorrido no vio el perfil (responde 999 a visitas automáticas).
- P2 se vio solo en Chrome de este Mac: ni Safari, ni Firefox, ni Windows, ni un teléfono, ni un lector de pantalla real. C4, C7 y casi todo C3 de P2 no tienen prueba automática.
- La spec de P3 se pensó sobre capturas del sitio y de la referencia a 1440 y 390 px, sin dibujar nada: que la etiqueta quepa en dos líneas y que "QuantumDungeonTools" entre en media columna del teléfono sale de una cuenta.
- El 4.8/5 de C2 de P3 es la App Store de EE. UU. el 2026-12-24 (4.76, 1.997 valoraciones); otras tiendas no se miraron.
- `withastro/action` instala con `npm install`, no con `npm ci`: un `package-lock.json` desfasado no haría fallar el CI.
- Que un check fallido frene la publicación: solo lo comprueba una prueba que lee el flujo; en GitHub no ha fallado ninguno.

## Before touching

- Cada push a `main` publica el sitio, también si solo cambia documentación; tarda un minuto aproximado.
- Node 24.24.0 está en nvm y el alias `default` es 22.17.0: poner la 24 en el PATH antes de los scripts de bstack y de npm.
- En la máquina Windows la rama local `feat/p2-poteto-look` es la que GitHub llama `feat/p2-poteto-look-windows`: no hacer pull ni push allí con el nombre viejo. `main` trae la versión del Mac, con otras decisiones (D11 a D33 de la spec de P2).
- En zsh, `$VAR:refs/heads/x` se rompe (`:r` es un modificador): escribir `"${VAR}:refs/heads/x"`. Así se borró una rama remota antes de copiarla; se restauró.
- P3 suma un enlace al menú: leer D18, D23 y D33 de la spec de P2 antes de tocar anclas o la cabecera.
- Pages usa GitHub Actions como origen: no volver a `legacy`. En `gh` tiene que estar activa `bettogamer`.
- El correo anónimo de GitHub está en la configuración local de git de esta copia: en un clon nuevo, ponerlo antes del primer commit.
- No aplicar `npm audit fix --force`: baja Astro a la 5 (D12 de la spec de P1).
- Las capturas de poteto.fyi son temporales: rehacerlas con Playwright y `channel: 'chrome'`; no leer su HTML crudo.
