# SPORT 3 · 28/12/2026

**Tarea en revisión.** Ajustar la relación de aspecto de **Tu reserva** en escritorio (`/`) para que se adapte al tamaño del plano sin deformar sus controles. El usuario indicó no ejecutar pruebas hasta que dé el aviso para iniciar la revisión.

**Archivos.** `src/styles/index.css`, `AGENTS.md`, `docs/canchas.md`, `docs/pruebas.md`, `docs/cambios.md` y `memory.md`.

**Decisiones.** El panel mantiene proporción fija `440:740` y ancho `clamp(300px, (alto del mapa) × 440/740, 440px)`; `aspect-ratio: 440 / 740` define su alto y todos los rellenos, textos, botones e iconos se escalan con `--u-panel` (`ancho del panel / 440`) para que no haya deformaciones. `--alto-plano` limita por altura y por ancho disponible; la rejilla usa `var(--ancho-panel)` con alineación centrada. El mapa conserva su proporción `1:1` y en móvil (`<= 900 px`) el apilado queda igual.

**Verificación.** No se ejecutaron pruebas ni compilación por indicación expresa del usuario; pendiente de revisión visual y de `pnpm test`/`pnpm build`/`pnpm test:ui` cuando lo solicite.

**Observaciones / bloqueos.** Sin bloqueos. En pantallas muy altas (más de ~900 px de alto) el panel llega a su ancho máximo de 440 px y queda centrado verticalmente frente al mapa, que sigue creciendo.

**Próximo paso.** Esperar la revisión del usuario y, si da el visto bueno, ejecutar las pruebas y compilación. Ver [guía del mapa](docs/canchas.md), [inventario](docs/estructura.md) e [historial](docs/cambios.md).
