# Administración

Abrir [la ruta administrativa](http://localhost:5173/admin) en el servidor de desarrollo o usar Administración en la demo. Los ejemplos se pueden editar y cancelar.

Elegir fecha y pulsar **Todas**, **Fútbol** o **Vóley**. Vóley reúne Wally 1, 2 y 3. Para ver una sola cancha, elegirla en la lista junto a los botones. Cambiar de deporte borra la selección individual y conserva la fecha. El filtro se mantiene al pasar de Reservas a Agenda, Resumen, Caja o Estadísticas. Nueva reserva propone la primera cancha del filtro.

| Sección | Uso |
|---|---|
| Resumen | Revisar solicitudes del día seleccionado y ocupación por horas confirmadas sobre horas habilitadas. |
| Agenda | Pulsar un horario libre para crear una reserva o uno ocupado para consultar la solicitud o editarlo. Deslizar la tabla horizontalmente en móvil. |
| Reservas | Aprobar, rechazar, cobrar el saldo, editar o cancelar según el estado. Las creadas por el encargado se confirman directamente. |
| Caja | Consultar movimientos por fecha de pago. El saldo de turnos indica lo que falta cobrar de los partidos del día seleccionado. |
| Estadísticas | Ver los últimos siete días de caja y el número de canchas con reserva confirmada por hora. |
| Configuración | Ajustar modalidad de pago, confirmación y plazo global. Editar horario, mantenimiento y precios por cancha. |

Al mover una reserva se comprueba el intervalo antes de guardar, se recalcula el precio y se respeta lo pagado. Si el nuevo importe es menor que el abono, primero hay que cancelar y resolver el dinero. Cambiar una tarifa no altera turnos ya registrados. Un cierre que afecte a turnos futuros requiere confirmación para conservarlos.

Al cancelar, devolver genera un movimiento negativo, retener conserva el cobro y trasladar abona el importe a otra reserva confirmada con suficiente saldo sin crear ingresos. Para localizar el cobro de un partido de mañana hecho hoy, abrir Caja y pulsar Hoy.

**Reiniciar demo** reemplaza las reservas, los movimientos y los ajustes de SPORT 3 del navegador por los ejemplos iniciales. Requiere confirmación.

[Índice](indice.md)
