# Mapa de canchas
La página principal permite comparar cuatro canchas para un mismo día y hora. De forma inicial muestra las 20:00 o la hora actual si es más tarde. Se puede explorar desde hoy hasta 30 días después. Las flechas cambian el grupo de días.

- **Apagada y punto verde**. Cancha disponible.
- **Borde lima y marca de selección**. Cancha libre elegida. El mapa preselecciona la primera libre si la selección anterior ya no sirve.
- **Luz encendida y candado**. Turno bloqueado. Figura como ocupado en la hora actual y reservado para horarios futuros.

Los estados describen la agenda simulada, sin sensores de ocupación. El botón de ampliar permite inspeccionar el plano. En móvil se puede desplazar el plano ampliado.

## Modificación y prueba
Cambiar el horario en src/data/demo.js. Si cambia el número de canchas, actualizar también los centros del dibujo y el contador. El plano se dibuja desde src/components/mapa/escena.js. Mapa.jsx superpone botones HTML para permitir selección por teclado.

Cambiar hora y fecha. Comprobar que cada botón coincide con la luz de su cancha y que las reservadas no admiten selección.

[Índice](indice.md)
