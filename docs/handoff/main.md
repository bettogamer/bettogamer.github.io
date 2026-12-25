Next session: build-from-spec, on opus

## Said and not written

- El dueño descartó crear una organización `betto-gomez` para tener otra dirección: se queda con `bettogamer.github.io` (D4 del plan).
- Pidió la segunda cuenta de GitHub fuera del historial: ningún documento, commit o pull request la nombra.
- Un "sí" a abrir el pull request no vale como permiso de push: el hook `no-push` pide que su mensaje diga "push".

## Waiting for the owner

- Si la ciudad, la zona horaria y la disponibilidad remota del CV entran en la portada: recomiendo sumarlas a P3; no lo ha respondido.
- La etiqueta sobre el título y los botones bajo el resumen que tiene la referencia: propuestos para P3 en la spec de P2; no lo ha comentado.
- N2: la spec de P2 la resuelve en C5; se cierra con `notes.js answer N2 --fixed <commit>` cuando esté construida.
- El respaldo `.git/before-account-rewrite.bundle` aún contiene el nombre de la segunda cuenta: recomiendo borrarlo; se le dijo que puede hacerlo cuando quiera.

## Not verified

- En qué navegador o teléfono miró el dueño P1: no lo dijo.
- Que Georgia sea la serif de la referencia en Mac y iPhone: solo se comparó en Chrome para Windows. Allí su lista pone primero una serif china.
- El menú de la referencia se vio abrirse a 390 px; no se probó cómo cierra ni qué hace entre 390 y 1440 px. Los 1024 px de D6 salen de su clase `lg:`.
- `withastro/action` instala con `npm install`, no con `npm ci`: un `package-lock.json` desfasado no haría fallar el CI. Nadie decidió si importa.
- Que un check fallido frene la publicación en GitHub: solo lo comprueba una prueba que lee el flujo; allí no ha fallado ninguno.

## Before touching

- Cada push a `main` publica el sitio, también si solo cambia documentación; tarda un minuto aproximado.
- Pages quedó con GitHub Actions como origen. GitHub lo había activado solo, en un modo que publica la rama tal cual: no volver a `legacy`.
- El correo anónimo de GitHub está en la configuración local de git de esta copia: en un clon nuevo hay que ponerlo antes del primer commit.
- En `gh` hay más de una cuenta: tiene que estar activa `bettogamer`.
- No aplicar `npm audit fix --force`: baja Astro a la 5 (D12 de la spec de P1).
- Las capturas de poteto.fyi eran temporales: volver a hacerlas con Playwright y `channel: 'chrome'`; no leer su HTML crudo.
