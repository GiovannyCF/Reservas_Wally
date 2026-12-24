# Datos locales
Sport Wally no necesita backend. Las reservas ficticias iniciales se calculan con turnosBase en src/data/demo.js. Las nuevas se guardan en localStorage con la clave `sport-wally.reservas.v1` como lista de objetos con cancha, fecha local, hora, nombre, precio y sena.

src/reservas/almacenamiento.js lee, valida y escribe esa clave. El hook useReservas actualiza ambas vistas y escucha cambios del origen en otras pestañas. El reinicio usa removeItem solo para esta clave.

## Límites
No hay autenticación ni bloqueo transaccional entre navegadores. No se sincronizan equipos, perfiles o puertos distintos. Al abrir una copia del HTML local, la persistencia depende de cómo el navegador trate las rutas de archivo. Un perfil privado puede borrar los datos al cerrar. Usar únicamente nombres de ejemplo.

## Prueba
Recargar la misma dirección tras reservar y verificar el historial. Reiniciar la demo y verificar que se conservan los ejemplos. Si el navegador impide guardar datos, comprobar sus permisos o usar el servidor local.

[Índice](indice.md)
