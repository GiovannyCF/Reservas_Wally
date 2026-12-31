# Cómo comprobar la demo

1. Ejecutar `pnpm test` para validar fechas, tarifas, solapamientos, pagos y caja, cancelaciones, vencimiento, configuración, persistencia y reinicio.
2. Ejecutar `pnpm build` para generar la web y el HTML portátil.
3. Ejecutar `pnpm test:ui` con Edge en Windows. En otros sistemas instalar Chromium con `pnpm exec playwright install chromium`. Las capturas se guardan en `.test-output/`.

Playwright fija la hora a las 10:30 del 24 de diciembre de 2026. Los recorridos de 1440, 1024, 390 y 320 px usan la web. El de 1366 px abre el HTML portátil sin conexión. Se ensaya además una pantalla táctil de 375 px sin WebGL. Son simulaciones de navegador. Para medir fluidez, usar un teléfono físico.

## Ensayo manual

- Comprobar en escritorio que el mapa cuadrado (`1:1`) sea el protagonista a la izquierda, visible completo al entrar, y que Tu reserva (`300–440 px`, proporción `440:740` respecto a la altura del mapa) quede justo a su lado sin huecos excesivos ni controles deformados. Pasar el cursor por una cancha libre y retirarlo antes de terminar la secuencia. Verificar que se apagan los focos, que la reservada mantiene su luz y candado y que solo al elegir una libre aparece Volver al mapa.
- En Administración seleccionar Fútbol y luego Fútbol 2. Cambiar a Vóley y comprobar que la agenda contiene solo Wally 1, 2 y 3. Pulsar Todas para recuperar las seis canchas.

- Con ejemplos iniciales, seleccionar mañana a las 20 h y Wally 2. Probar el teclado, la vista ampliada, Escape y la vuelta al mapa. Confirmar con un nombre ficticio. Verificar la invitación y el comprobante sin enviar mensajes.
- Recargar y comprobar el bloqueo. En Administración filtrar por fecha y cancha, registrar el saldo y revisar la fecha de cobro. Cancelar devolviendo el importe y verificar que se libera el turno.
- Activar confirmación manual y plazo de un minuto. Solicitar, recargar antes de vencer y comprobar el contador. Al vencer, comprobar que no hay cargo y el turno queda libre. Repetir aprobando y rechazando por separado.
- Mover una reserva a un horario ocupado. Verificar que se conserva el original. Probar otro libre y comprobar que no aumenta la caja. Cambiar precio, cerrar una cancha con turnos y verificar la advertencia.
- Reiniciar la demo y confirmar que se restauran los ejemplos y ajustes. Comprobar el mismo recorrido en el archivo portátil.

[Índice](indice.md)
