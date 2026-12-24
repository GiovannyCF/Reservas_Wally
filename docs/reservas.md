# Reservas y pagos

Los valores iniciales se tomaron de la [web temporal de SPORT 3](https://sport3-4mkb.vercel.app/). El prototipo permite elegir directamente la cancha y combinar horas.

| Deporte | 15 a 19 h | 19 a 22 h |
|---|---:|---:|
| Fútbol 5 al aire libre | Bs 120/h | Bs 150/h |
| Wally techado | Bs 60/h | Bs 60/h |

Se utiliza la hora del dispositivo. El calendario del cliente muestra hoy y los 30 días siguientes. La última hora inicial por defecto es 21 h. Un intervalo se admite solo si cabe completo en el horario disponible. De 18 a 20 h, Fútbol cuesta Bs 270. Dos reservas consecutivas pueden compartir la hora de fin e inicio.

1. Elegir fecha, hora, duración y cancha. El selector y el mapa indican las opciones libres.
2. Indicar nombre ficticio, jugadores previstos y confirmados. El aporte divide el total entre los previstos. El conteo de participantes es informativo.
3. Revisar el pago configurado. La seña es la mitad, el QR completo cubre todo y el pago en cancha deja el saldo íntegro. El QR codifica un texto de demostración.
4. Con aprobación automática se confirma y se registra el importe simulado. Con revisión manual el turno queda bloqueado hasta aprobar, rechazar o agotar el plazo. El vencimiento se calcula aunque se cierre la pestaña.
5. Consultar Mis reservas. La invitación de un turno confirmado se puede copiar o abrir en WhatsApp. El usuario elige al destinatario y realiza el envío.

[Administración](administracion.md) · [Índice](indice.md)
