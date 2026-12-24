# Canchas y escena

El [plano entregado](../src/assets/plano.png) fija las posiciones de las seis canchas. A la izquierda están Fútbol 1, 2 y 3 de arriba hacia abajo. Arriba a la derecha están Wally 1, 2 y 3 de izquierda a derecha. Las coordenadas relativas en [canchas.js](../src/data/canchas.js) alinean la vista aérea con los botones HTML. El modelo es una interpretación del plano, sin escala arquitectónica.

En escritorio, el mapa ocupa tres cuartos del espacio entre las dos columnas. El panel de reserva conserva un mínimo de 300 px. Hasta 900 px de ancho, el mapa se muestra encima del panel.

Al pasar el cursor o enfocar una cancha libre, sus seis reflectores se encienden en secuencia. Al salir, se apagan. Las reservadas permanecen iluminadas y bloqueadas. El plano permanece en vista aérea hasta elegir una cancha libre en el mapa o cambiar de cancha en el selector.

Al elegir una cancha, la cámara se inclina y se acerca. La cubierta translúcida de Wally se recoge para mostrar la jugada. En Wally, los defensores reciben con los antebrazos y los delanteros saltan para jugar el balón sobre la red. Los equipos llevan uniformes numerados. Fútbol conserva su propia animación de pases sobre césped. Las jugadas se generan localmente.

- Un punto verde identifica un turno libre. Un candado indica una reserva o un cierre, un reloj indica revisión y una llave indica mantenimiento. El borde naranja y la marca de selección indican la cancha elegida.
- Con teclado, recorrer los botones con Tab y elegir con Enter. Usar Volver al mapa para elegir otra. Escape reduce la vista ampliada o sale del acercamiento.
- Con movimiento reducido, la cámara salta a la posición y la escena se mantiene quieta. Sin WebGL 2 se usa el plano con los mismos controles y el selector del panel.

[Índice](indice.md)
