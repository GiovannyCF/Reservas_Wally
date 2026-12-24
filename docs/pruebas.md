# Comprobar la presentación

## Pruebas automatizadas
1. `pnpm test` ejecuta tests/reservas.test.js con Node. Comprueba fechas, conflictos, persistencia y reinicio aislado.
2. `pnpm build` prepara dist y el HTML portátil.
3. `pnpm test:ui` ejecuta tests/recorrido.js en un perfil aislado de Edge en Windows. En otras plataformas requiere el Chromium de Playwright, instalable con `pnpm exec playwright install chromium`. Usa una fecha fija para repetir el mismo ejemplo. Las capturas quedan en .test-output.

## Ensayo manual
1. En Canchas, seleccionar mañana a las 20:00 y la cancha 2. Verificar su borde lima.
2. Cancelar una reserva antes del pago y comprobar que se puede volver a elegir el turno.
3. Confirmar con un nombre ficticio. Verificar la seña simulada y consultar Administración. Filtrar por la misma cancha y revisar el saldo.
4. Recargar, volver a la misma fecha y hora, y comprobar el candado y el historial. Cambiar de hora para verificar que las luces responden al nuevo turno.
5. Probar el diálogo ampliado con Tab, Enter y Escape. Comprobar el estado del mapa con movimiento reducido.
6. Restablecer desde Administración. Volver al horario y verificar que la cancha está libre.

[Índice](indice.md)
