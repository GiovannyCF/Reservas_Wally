# SPORT 3
Antes de empezar, leer [memory.md](memory.md) y consultar la guía correspondiente en [docs/indice.md](docs/indice.md). Mantener en este archivo las decisiones de producto, diseño y desarrollo.

## Producto y usuarios

SPORT 3 es una demostración de reservas en español para el complejo de Miraflores, Tarija.

- En `/`, elegir una de tres canchas de Fútbol 5 o tres de Wally. Consultar disponibilidad por fecha, hora y duración. Calcular aporte y jugadores faltantes. El comprobante se consulta en Mis reservas. El organizador decide si comparte su invitación.
- Abrir inicialmente de 15 a 22 h. Fútbol cuesta Bs 120 por hora antes de las 19 h y Bs 150 desde las 19 h. Wally cuesta Bs 60 por hora. Sumar cada hora del intervalo. Los precios, el horario y el mantenimiento se ajustan por cancha.
- Permitir pago completo por QR simulado, seña del 50 % o pago en cancha. Confirmar automáticamente o someter a revisión con bloqueo de 1 a 120 minutos. El encargado decide si devuelve, retiene o traslada el importe de una cancelación.
- En `/admin`, gestionar el mismo registro desde Resumen, Agenda, Reservas, Caja, Estadísticas y Configuración. Distinguir la fecha de cobro de la fecha del partido. La caja no cambia por trasladar un pago.
- En Administración, filtrar por Todas, Fútbol o Vóley. Vóley incluye las tres canchas Wally. Mantener el selector individual y aplicar el mismo filtro a las cifras, la agenda y las reservas.
- Conservar `sport3.demo.v1` en localStorage. No modificar datos de Sport Wally. Usar exclusivamente ejemplos ficticios, sin backend, Supabase, credenciales, números de tarjeta ni cargos reales. La demo administrativa es de acceso abierto.
- Consultar las guías en la raíz y en docs. Mantener los documentos fuera de la aplicación.

## Diseño y accesibilidad

- Respetar el plano y el logo blanco entregados, la composición de la guía de identidad y la tipografía Montserrat. Usar carbón (#151515), paneles #1E1E1E, naranja #FF6500 para seleccionar, verde #22C55E para indicar disponibilidad y rojo para errores.
- En escritorio, dar el protagonismo al plano cuadrado (`1:1`, visible completo al entrar) a la izquierda y ubicar Tu reserva compacto (`máx. 440 px`, mínimo `300 px`) justo a su lado sin huecos excesivos, alineando el contenedor con ambas tarjetas. Tu reserva conserva una proporción fija respecto al plano y escala todos sus controles en conjunto para no deformarse. Apilar las vistas en móvil.
- Mostrar el complejo de noche desde arriba. Mantener iluminadas las reservadas con candado y encender en secuencia los reflectores de una cancha libre al pasar el cursor o enfocarla. Abrir el detalle 3D solo al elegir una cancha libre y conservar Volver al mapa. Mantener el plano interactivo sin WebGL y respetar movimiento reducido.
- Mantener fecha y hora visibles, con iconos, textos y estados accesibles por teclado y tacto. Comprobar la legibilidad en celular y escritorio.

## Desarrollo
- Usar Node 22.12+ y pnpm. Ejecutar `pnpm install`, `pnpm dev`, `pnpm test` y `pnpm build` en la raíz. Ver [instalación](docs/instalacion.md).
- Escribir JavaScript con módulos ES y componentes funcionales de React. Usar Tailwind CSS y estilos compartidos. Mantener las reglas en src/reservas y los datos ficticios en src/data. Consultar el [inventario](docs/estructura.md).
- Validar cambios con pruebas y compilación. Al cambiar la interfaz, repetir el recorrido de [pruebas](docs/pruebas.md) en escritorio y móvil.
- Actualizar las guías afectadas y el inventario. Añadir cada cambio a [docs/cambios.md](docs/cambios.md) con fecha, motivo, archivos y verificación. No borrar el historial.
- Al avanzar o pausar, reemplazar el contexto obsoleto de memory.md con tarea, archivos, decisiones, verificaciones, bloqueos y próximo paso.
