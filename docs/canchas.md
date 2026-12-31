# Canchas y escena

El [plano entregado](../src/assets/plano.png) fija las posiciones de las seis canchas. A la izquierda están Fútbol 1, 2 y 3 de arriba hacia abajo. Arriba a la derecha están Wally 1, 2 y 3 de izquierda a derecha. Las coordenadas relativas en [canchas.js](../src/data/canchas.js) alinean la vista aérea con los botones HTML. El modelo es una interpretación del plano, sin escala arquitectónica.

La vista aérea conserva la proporción 1:1 del plano original de 1254 × 1254 px. En escritorio, el inicio aprovecha el 96 % del ancho (hasta 1760 px) y limita el plano a la altura disponible (`--alto-plano`, con tope por `100svh - 248px` y por el ancho de la ventana) para que el mapa y el panel se vean completos desde que entras en `1440 × 900`, `1366 × 768` y `1024 × 768`, sin recortes ni deformación. En móvil, el plano ocupa el ancho disponible y el panel aparece debajo. La escena ampliada mantiene la proporción y cabe en la pantalla.

En escritorio, el contenedor se ajusta al ancho del plano cuadrado más el espacio entre columnas y el panel (`minmax(0, 1fr) var(--ancho-panel)`), de modo que el mapa ocupa todo su lado como elemento principal, sin huecos excesivos entre tarjetas, con el título alineado a la izquierda del mapa y la ubicación a la derecha de Tu reserva. El panel Tu reserva conserva una proporción fija de `440:740` tomada de la altura del mapa, con ancho entre `300` y `440 px`: todos sus rellenos, tipografías, botones e iconos se escalan en conjunto mediante `--u-panel`, por lo que se adapta a la imagen sin deformaciones y queda centrado verticalmente junto al mapa. Hasta 900 px de ancho, el mapa se muestra encima del panel.

Al pasar el cursor o enfocar una cancha libre, sus seis reflectores se encienden en secuencia. Al salir, se apagan. Las reservadas permanecen iluminadas y bloqueadas. El plano permanece en vista aérea hasta elegir una cancha libre en el mapa o cambiar de cancha en el selector.

Al elegir una cancha, la cámara se inclina y se acerca. La cubierta translúcida de Wally se recoge para mostrar la jugada. En Wally, los defensores reciben con los antebrazos y los delanteros saltan para jugar el balón sobre la red. Los equipos llevan uniformes numerados. Fútbol conserva su propia animación de pases sobre césped. Las jugadas se generan localmente.

- Un punto verde identifica un turno libre. Un candado indica una reserva o un cierre, un reloj indica revisión y una llave indica mantenimiento. El borde naranja y la marca de selección indican la cancha elegida.
- Con teclado, recorrer los botones con Tab y elegir con Enter. Usar Volver al mapa para elegir otra. Escape reduce la vista ampliada o sale del acercamiento.
- Con movimiento reducido, la cámara salta a la posición y la escena se mantiene quieta. Sin WebGL 2 se usa el plano con los mismos controles y el selector del panel.

[Índice](indice.md)
