# Agenda de administración
Abrir Administración desde la cabecera o la confirmación. La agenda muestra la fecha elegida en Canchas. El selector de fecha y el filtro de cancha permiten localizar un turno sin alterar el mapa del cliente.

El registro muestra el nombre, el turno, el pago simulado y el saldo. El total de señas se calcula sobre las filas filtradas. Las reservas creadas en el navegador se distinguen por el texto «Mi reserva».

## Reinicio
Pulsar Reiniciar demo y confirmar. Desaparecen todas las reservas añadidas en ese navegador para esta demo. Se conservan los ejemplos iniciales. El panel no requiere contraseña, por lo que se deben usar datos ficticios.

## Modificación y prueba
src/pages/Administracion.jsx gestiona la fecha y la confirmación de reinicio. src/components/administracion/Agenda.jsx aplica filtros y calcula totales. Reservar un turno, verlo en el filtro correspondiente, cancelar el reinicio y luego confirmarlo para verificar ambos casos.

[Índice](indice.md)
