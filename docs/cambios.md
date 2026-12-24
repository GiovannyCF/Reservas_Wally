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

## 2026-12-24 · Guía unificada
Se integraron PRODUCT.md y DESIGN.md en AGENTS.md y se retiraron los archivos separados para mantener una sola guía. Se actualizó el inventario en docs/estructura.md y la referencia en memory.md. Se conserva el almacenamiento local. Se verificaron las referencias y pasaron las cuatro pruebas y la compilación temporal de Vite.

## 2026-12-24 · SPORT 3

### 1. Escena del complejo

Se sustituyeron la marca Wally y el dibujo anterior por los recursos entregados en src/assets, las coordenadas de src/data/canchas.js y la escena de src/components/mapa/escena3d. Se incorporaron Three.js y React Three Fiber en package.json y pnpm-lock.yaml. Se comprobaron los encuadres de Fútbol y Wally y se redujo la pared frontal de Wally para que se vea el equipo.

### 2. Turnos y persistencia

Se actualizaron src/data/demo.js y src/reservas para calcular tarifas por hora, rechazar cruces, separar canchas por deporte, controlar el vencimiento y gestionar pagos. Se conserva el almacén anterior con otra clave. Las pruebas de tests/reservas.test.js incluyen el turno de Bs 270, las seis combinaciones de pago y confirmación y las tres opciones de cancelación.

### 3. Mapa e identidad

Se adaptaron index.html, src/main.jsx, App.jsx, pages/Canchas.jsx, components/mapa/Mapa.jsx, components/reserva/Horario.jsx y styles/index.css a la guía gráfica. Se revisaron la selección táctil, el teclado, la cubierta móvil, el movimiento reducido y el plano sin WebGL. La vista móvil muestra la fecha y hora junto al mapa.

### 4. Reserva y comprobante

Se integraron componentes de participantes, invitación, QR simulado, historial y saldo en src/components/reserva/Reserva.jsx y comunes/Turno.jsx. Se comprobó la persistencia al recargar y se verificó el enlace de invitación sin enviar mensajes.

### 5. Administración

Se implementaron los seis módulos en src/pages/Administracion.jsx, src/components/administracion y src/styles/administracion.css. Se probaron aprobación, edición, cobro, cancelación, devolución, movimiento de seña y reinicio. Caja usa la fecha del movimiento y la agenda usa la del partido.

### 6. Distribución y guías

Se ajustaron vite.config.js, scripts/portatil.js y .gitignore. Se actualizaron tests/recorrido.js, README.md, .github/assets, AGENTS.md, memory.md y las guías Markdown de docs. Se conservaron el Worker y la ruta /admin. Pasaron pnpm test (12 pruebas), pnpm build y pnpm test:ui con Edge en cinco tamaños, incluido el archivo portátil desconectado, y un recorrido táctil adicional sin WebGL. Se verificaron 64 referencias relativas y ambas rutas en el servidor local. No se publicó en remoto.

## 2026-12-24 · Más espacio para el mapa y filtros por deporte

- Para que el plano se vea completo, src/styles/index.css distribuye las columnas en proporción 3 a 1 con un mínimo de 300 px para la reserva. Se conserva la disposición vertical del celular.
- En src/pages/Canchas.jsx y src/components/mapa/Mapa.jsx se quitó el acceso separado al 3D. Elegir una cancha libre abre la jugada y Volver al mapa conserva el turno. En escena3d/Complejo.jsx y materiales.js cada reflector ilumina el suelo en secuencia al pasar el cursor o enfocar con teclado. Las reservadas mantienen luz y candado.
- Para consultar los turnos de un mismo deporte, src/pages/Administracion.jsx y src/styles/administracion.css incorporan Todas, Fútbol y Vóley con selección individual. El filtro se aplica a los indicadores y las vistas con fecha. Se identificó el selector de cancha en src/components/administracion/Editor.jsx.
- Se actualizaron AGENTS.md, memory.md, README.md, .github/assets y las guías de canchas, administración, estructura y pruebas. tests/recorrido.js comprueba el reparto, la iluminación del césped, la selección directa, la vuelta y los filtros.
- Pasaron las 12 pruebas de lógica, la compilación web y portátil y los recorridos en Edge con cinco tamaños y un caso táctil sin WebGL. Se verificaron ambas rutas locales.

## 2026-12-24 · Jugadores de Wally

Para distinguir mejor las posturas y los equipos en el acercamiento 3D, se incorporaron atletaWally.js y EquipoWally.jsx en src/components/mapa/escena3d. Complejo.jsx utiliza los nuevos modelos articulados únicamente en Wally. Los uniformes tienen dorsales y rodilleras. Los defensores se agachan para recibir y los delanteros levantan las manos y saltan. El modelo de fútbol, la cámara, la interfaz y las reservas permanecen iguales.

Se actualizaron .github/assets/mapa-movil.png, docs/canchas.md, docs/componentes.md, docs/estructura.md y memory.md. Se revisó la jugada en escritorio, móvil simulado y vista ampliada. Pasaron las 12 pruebas de lógica, la compilación web y portátil y pnpm test:ui, incluido el recorrido sin WebGL.
