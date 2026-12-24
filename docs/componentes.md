# Componentes de interfaz

| Archivo dentro de src/components | Función y motivo |
| --- | --- |
| mapa/escena.js | Proyecta el complejo, las redes y las luces en canvas. Reutiliza el entorno para no redibujar la vegetación al cambiar de turno. |
| mapa/Mapa.jsx | Sitúa controles accesibles sobre el plano y permite ampliarlo. |
| reserva/Horario.jsx | Agrupa días y horas y deshabilita las franjas pasadas. |
| reserva/Reserva.jsx | Mantiene el turno elegido entre el resumen, la seña y la confirmación. |
| administracion/Agenda.jsx | Reúne reservas de ejemplo y locales para filtrar por fecha y cancha. |
| comunes/Modal.jsx | Usa dialog nativo para gestionar foco, cierre con Escape y fondo inactivo. |
| comunes/Turno.jsx | Reutiliza el mismo resumen de fecha, cancha y hora en la reserva y en el historial. |

Para modificar la disponibilidad cambiar la lógica de src/reservas y comprobar tanto el mapa como la agenda. Para cambios visuales comprobar el foco y los anchos indicados en [pruebas](pruebas.md).

[Índice](indice.md)
