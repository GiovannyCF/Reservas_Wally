# Datos del navegador

El motor lee y guarda una sola instantánea en `sport3.demo.v1`. Incluye configuración, reservas, movimientos de caja y una revisión. La primera apertura genera ejemplos con fechas relativas. La clave de Sport Wally se conserva. El reinicio solo afecta a SPORT 3.

Las vistas comparten el origen. Una pestaña recibe los cambios de otra mediante el evento storage. Antes de escribir se vuelve a leer la revisión y se comprueban conflictos. Esta comprobación permite detectar datos desactualizados, pero localStorage no ofrece transacciones entre equipos ni sincronización multiusuario.

Si el navegador bloquea el almacenamiento, habilitarlo para esta dirección. Si los datos están dañados, el reinicio desde Administración permite recuperar la demo con los ejemplos. Cambiar de dirección, puerto, archivo o perfil puede mostrar otra agenda. No almacenar datos personales ni información bancaria.

[Índice](indice.md)
