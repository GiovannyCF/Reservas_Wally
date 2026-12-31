# Historial de cambios

## 2026-12-31 · Revisión del proyecto y README actualizado

Se revisó el proyecto contra README.md y se actualizaron las capturas de .github/assets (canchas.png, mapa-movil.png, pago-movil.png y agenda-movil.png) con tomas recientes de 1440 y 390 px acordes al diseño actual. En README.md se precisaron la clave `sport3.demo.v1` y la conservación del almacén anterior de Sport Wally, el paso **Continuar** y el QR de demostración, el filtro **Todas / Fútbol / Vóley** de Administración y el reinicio desde ese panel. Se verificó que las referencias locales, los precios, los textos y los comandos coinciden con la aplicación. Pasaron pnpm test (12), pnpm build (web y portátil) y pnpm test:ui en Edge en los cinco tamaños más el recorrido táctil sin WebGL.

## 2026-12-28 · Tu reserva con proporción fija frente al plano

A pedido del usuario, se cambió la relación de aspecto del panel Tu reserva en src/styles/index.css para que se adapte al tamaño del plano sin deformarse: su ancho se deriva de la altura del mapa con proporción `440:740` (entre 300 y 440 px), usa `aspect-ratio: 440 / 740` y escala en conjunto rellenos, tipografías, botones, selector e iconos con la unidad `--u-panel` basada en el ancho del panel. Se ajustó `--alto-plano` para considerar también el ancho disponible, el contenedor suma el ancho real del panel y la rejilla usa `var(--ancho-panel)` con alineación centrada. Se actualizaron AGENTS.md, docs/canchas.md, docs/pruebas.md y memory.md. Por indicación del usuario no se ejecutaron pruebas en este paso; quedan pendientes para la revisión.

## 2026-12-28 · Panel Tu reserva proporcional al mapa

A pedido del usuario, se alineó la altura de Tu reserva con la del mapa en escritorio (`align-items: stretch`, `justify-content: space-between` y `margin-top: 0` en `.resumen`), conservando su ancho compacto (`máx. 440 px`) y escalando suavemente padding, encabezado, botones de fecha, horas, selector de duración y CTA con `clamp(..., svh, ...)` en src/styles/index.css (respetando `min-height: 28px` del selector de cancha mediante `.panel > label select`). Se retiraron los overrides antiguos de `.panel` en `max-height: 805px` y se añadió la verificación de alineación vertical en tests/recorrido.js. Pasaron pnpm build (web y portátil) y pnpm test:ui en Edge en los cinco tamaños más el recorrido táctil sin WebGL.

## 2026-12-28 · Restauración de la orientación original del plano

A pedido del usuario, se revirtió la rotación de 90° en src/components/mapa/escena3d/Complejo.jsx y src/components/mapa/Mapa.jsx para devolver Fútbol 1, 2 y 3 a la izquierda y Wally 1, 2 y 3 arriba a la derecha, conservando el encuadre compacto sin huecos, el mapa protagonista `1:1` visible completo al entrar y el panel Tu reserva (`máx. 440 px`). Se actualizó docs/canchas.md y memory.md. Pasaron pnpm build (web y portátil) y pnpm test:ui en Edge en los cinco tamaños más el recorrido táctil sin WebGL.

## 2026-12-28 · Ajuste compacto entre mapa protagonista y Tu reserva

Para eliminar el hueco vacío entre el mapa y Tu reserva en escritorio, se cambió `.reserva-grid` en src/styles/index.css a `minmax(0, 1fr) minmax(300px, 440px)` con `align-items: center`, y se ajustó el contenedor a `min(1760px, 95%, calc(var(--alto-plano) + 26px + 440px + var(--separacion-reserva)))`. Se conservó la rotación de 90° (`Fútbol` arriba, `Wally` a la derecha, techo rojo abajo), la proporción `1:1` sin deformación y la visibilidad completa al entrar. Se actualizaron tests/recorrido.js, AGENTS.md, docs/canchas.md, docs/pruebas.md y memory.md. Pasaron pnpm build (web y portátil) y pnpm test:ui en Edge en todos los tamaños más el recorrido táctil sin WebGL.

## 2026-12-28 · Rotación de 90° del plano (Fútbol arriba, Wally a la derecha, techo rojo abajo)

A pedido del usuario, se rotó la vista aérea 90° en sentido horario en src/components/mapa/escena3d/Complejo.jsx (`group` con `rotation-y={-Math.PI / 2}` y cámara ajustada) y en src/components/mapa/Mapa.jsx (imagen alternativa rotada y transformación de `estilo(c)` para botones HTML), manteniendo la proporción `1:1` y el acercamiento 3D original para Fútbol y Wally. Se actualizaron docs/canchas.md y memory.md. Pasaron pnpm build (web y portátil) y pnpm test:ui en Edge en los cinco tamaños más el recorrido táctil sin WebGL.

## 2026-12-28 · Plano completo visible al entrar en escritorio

Con confirmación del usuario, se ajustó `.mapa:not(.grande)` en src/styles/index.css usando `--alto-plano: max(320px, calc(100svh - 248px))` y `padding-bottom: 14px` en `main` del inicio para que el plano cuadrado se vea completo sin desplazar en `1440 × 900`, `1366 × 768` y `1024 × 768`, manteniendo la proporción `1:1`, el mapa grande, el reparto 50/50 y el panel Tu reserva compacto y centrado en la mitad derecha. Se actualizó tests/recorrido.js para comprobar el encuadre completo en todos los tamaños `>= 1024 px`. Pasaron pnpm build (web y portátil) y pnpm test:ui en Edge en los cinco tamaños más el recorrido táctil sin WebGL. Se revisaron las capturas de 1440, 1366, 1024 y 390 px.

## 2026-12-28 · Proporción compacta de Tu reserva en el inicio

A pedido del usuario, se ajustó el panel Tu reserva en src/styles/index.css para evitar que sus botones y espacios se deformaran al crecer la columna derecha. En escritorio, el panel conserva un ancho máximo de 440 px (mínimo 300 px), controles compactos y ritmo vertical uniforme (`justify-content: flex-start`), centrado dentro de la mitad derecha (y alineado arriba cuando el alto es `<= 805 px` para mantenerse completo en pantalla). Se actualizó tests/recorrido.js y las guías AGENTS.md, docs/canchas.md, docs/pruebas.md y memory.md. Pasaron pnpm build (web y portátil) y pnpm test:ui en Edge en los cinco tamaños más el recorrido táctil sin WebGL.

## 2026-12-28 · Mapa más grande manteniendo 50/50 y proporción 1:1

Se eliminó el tope de ancho dependiente de la altura en src/styles/index.css para aprovechar el 96 % de la pantalla (hasta 1760 px) en escritorio, conservando el reparto 50/50 y el plano cuadrado sin deformar. Se compactaron ligeramente la barra superior, cabecera, filtros, relleno del mapa y leyenda solo en el inicio para encajar el mapa ampliado (~655 × 655 px) en 1440 × 900. Se ajustó tests/recorrido.js para comprobar que el mapa ocupa al menos el 45 % del ancho en escritorio (>= 1366 px) y cabe completo en 1440 × 900. Se actualizaron docs/canchas.md y memory.md. Pasaron pnpm build (web y portátil) y pnpm test:ui en Edge en los cinco tamaños más el recorrido táctil sin WebGL.

## 2026-12-28 · Reparto 50/50 en el inicio

A pedido del usuario, se cambió la distribución de escritorio de 75/25 a 50/50 entre el mapa cuadrado y el panel Tu reserva en src/styles/index.css, sin deformar el plano y conservando el mínimo de 300 px para el panel y la pila vertical en móvil. Se actualizaron AGENTS.md, docs/canchas.md, docs/pruebas.md y la verificación de reparto en tests/recorrido.js. Pasaron pnpm test (12), pnpm build (web y portátil) y pnpm test:ui en Edge en los cinco tamaños más el recorrido táctil sin WebGL. Se revisaron las capturas de 1440, 1366, 1024 y 390 px.

## 2026-12-28 · Encuadre de la página de reservas

Se ajustó el ancho de la página a la altura de escritorio en src/styles/index.css para mostrar el plano cuadrado completo junto al panel. Se equilibró el espacio del panel y se adaptó el mes en src/components/reserva/Horario.jsx para evitar saltos de línea. Se actualizaron docs/canchas.md y tests/recorrido.js con la comprobación del encuadre. Pasaron las pruebas de lógica y la compilación. Se comprobó el recorrido visual en Edge para escritorio y móvil.

## 2026-12-28 · Proporción del plano principal

Se conservó la proporción cuadrada del plano de 1254 × 1254 px en la web. Se ajustaron el tamaño adaptable en src/styles/index.css, las coordenadas en src/data/canchas.js y la proyección en src/components/mapa/Mapa.jsx y escena3d/Complejo.jsx. Se actualizaron las guías de canchas y estructura. Se añadió una comprobación de proporción en tests/recorrido.js. Pasaron pnpm test, pnpm build y pnpm test:ui en escritorio, móvil y el HTML portátil, incluido el plano sin WebGL.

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
