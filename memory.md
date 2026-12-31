# SPORT 3 · 31/12/2026

**Tarea completada.** Revisión del proyecto y puesta al día de `README.md`, incluidas las capturas de `.github/assets` tomadas de la interfaz actual (1440 y 390 px).

**Archivos.** `README.md`, `.github/assets/canchas.png`, `.github/assets/mapa-movil.png`, `.github/assets/pago-movil.png`, `.github/assets/agenda-movil.png`, `docs/cambios.md` y `memory.md`.

**Decisiones.** El README refleja la clave `sport3.demo.v1` sin tocar el almacén anterior de Sport Wally, el paso **Continuar** con QR simulado, el filtro **Todas / Fútbol / Vóley** de Administración y el reinicio desde ese panel. Las guías de `docs` no necesitaban cambios de comportamiento.

**Verificación.** Pasaron `pnpm test` (12 pruebas), `pnpm build` (web y portátil, incluido `dist/SPORT-3.html`) y `pnpm test:ui` en Edge en 1440, 390, 1024, 320 y 1366 px más el recorrido táctil sin WebGL. Se comprobaron las referencias locales y los textos del recorrido contra la aplicación.

**Observaciones / bloqueos.** Sin bloqueos. No se encontró un archivo `/plan` en el repositorio ni en la configuración local.

**Próximo paso.** Listo para revisión del usuario; no se hizo commit. Ver [README](README.md), [guía de pruebas](docs/pruebas.md) e [historial](docs/cambios.md).
