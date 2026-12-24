# Reserva y seña simulada
La persona elige una cancha libre, verifica la hora, introduce un nombre ficticio y confirma el pago simulado. Se pide una confirmación explícita para poder volver al resumen sin bloquear una cancha. No hay pasarela de pagos.

Cada turno comienza en una hora entera y dura 60 minutos. Se admite la franja en curso. La última termina a medianoche. Los valores de ejemplo son Bs 80 por hora y Bs 40 de seña. Editar precio y anticipo en src/data/demo.js manteniendo la relación de la mitad o ajustar también el texto del formulario.

## Regla de disponibilidad
Reserva.jsx conserva el turno durante todo el diálogo. almacenamiento.js vuelve a leer los datos al guardar. disponibilidad.js rechaza nombres en blanco, horas anteriores y otra reserva con la misma fecha, hora y cancha. La confirmación ofrece abrir el panel en la fecha elegida.

## Prueba
Cancelar antes del pago y verificar que el turno siga libre. Repetir, confirmar y recargar. Consultar el mismo horario y Mis reservas. El turno debe figurar bloqueado y aparecer una sola vez. Ver [almacenamiento](almacenamiento.md).

[Índice](indice.md)
