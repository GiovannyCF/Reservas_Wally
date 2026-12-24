# Sport Wally
Demo local de reservas de Wally en español. Leer [memory.md](memory.md) antes de empezar y buscar la guía correspondiente en [docs/indice.md](docs/indice.md).

## Desarrollo
- Usar Node 22.12+ y pnpm. Ejecutar `pnpm install`, `pnpm dev`, `pnpm test` y `pnpm build` en la raíz. Ver [instalación](docs/instalacion.md).
- Escribir JavaScript con módulos ES y componentes funcionales de React. Usar Tailwind CSS y estilos compartidos. Mantener las reglas en src/reservas y los datos ficticios en src/data. Consultar el [inventario](docs/estructura.md).
- Conservar / y /admin con la misma fuente de reservas. Sin servidor de datos ni cobros reales. Nunca pedir credenciales o números de tarjeta. Mantener la documentación fuera de la aplicación.
- Validar cambios con pruebas y compilación. Al cambiar la interfaz, repetir el recorrido de [pruebas](docs/pruebas.md) en escritorio y móvil.
- Actualizar las guías afectadas y el inventario. Añadir cada cambio a [docs/cambios.md](docs/cambios.md) con fecha, motivo, archivos y verificación. No borrar el historial.
- Al avanzar o pausar, reemplazar el contexto obsoleto de memory.md con tarea, archivos, decisiones, verificaciones, bloqueos y próximo paso.
