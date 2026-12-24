# Historial de cambios

## 2026-12-24 · Inicio
Se registraron las reglas en AGENTS.md, el punto de continuidad en memory.md y la navegación en docs/indice.md para separar el proyecto de las guías. Se revisó la estructura contra el plan aprobado.

## 2026-12-24 · Aplicación
- Configuración de pnpm, Vite, React, Tailwind y Manrope en package.json, pnpm-workspace.yaml, vite.config.js, index.html y src/main.jsx. Corregida la importación de la fuente tras el primer intento. Compilación correcta.
- Mapa en perspectiva con marcadores accesibles y controles de fecha y hora en src/components/mapa, src/components/reserva y src/pages/Canchas.jsx. Revisadas capturas a 390, 1024 y 1440 px.
- Flujo de seña, persistencia, historial individual y agenda en src/reservas, src/data, src/App.jsx y src/components/administracion. tests/recorrido.js verificó cancelar, confirmar, consultar, recargar y reiniciar en cuatro tamaños.

## 2026-12-24 · Presentación y entrega
- Se ajustaron src/data/demo.js, Mapa.jsx e index.css para variar la ocupación de las 20:00 por día, ampliar el plano en pantallas pequeñas y mejorar la tabla móvil.
- Se incorporó scripts/portatil.js al build y se adaptaron src/main.jsx, src/App.jsx, src/assets/wally.svg e index.html para abrir el prototipo sin servidor.
- Se completaron las guías en docs, la ficha del producto y la dirección visual. Se verificaron 32 enlaces Markdown. Se formatearon las fuentes con Prettier.
- Pruebas finales en tests/reservas.test.js y tests/recorrido.js. Cuatro pruebas de lógica y cinco recorridos en Edge correctos, incluido el HTML local. Compilación correcta. Las rutas / y /admin respondieron en el servidor de presentación.

## 2026-12-24 · Presentación del repositorio
Se creó README.md con el recorrido de una reserva, la instalación, los comandos y enlaces al código. Se copiaron cuatro capturas de la demo a .github/assets para que GitHub pueda mostrarlas. Se actualizaron docs/indice.md y docs/estructura.md. Se verificaron 51 referencias locales, cuatro pruebas de lógica y la compilación.

## 2026-12-24 · Despliegue desde GitHub
Se configuró el Worker estático en wrangler.jsonc para servir la aplicación y permitir la recarga de /admin. Se fijó pnpm en package.json, se sincronizó pnpm-lock.yaml y se excluyeron archivos locales de Wrangler y de entorno en .gitignore. Se actualizaron las guías de instalación y estructura. Pasaron la instalación congelada, las cuatro pruebas, la compilación y la simulación de despliegue. Edge verificó ambas rutas y la recarga de la agenda con Wrangler local.
