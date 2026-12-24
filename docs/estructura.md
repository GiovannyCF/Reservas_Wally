# Estructura y responsabilidades

## Raíz
| Archivo | Responsabilidad |
| --- | --- |
| [README.md](../README.md) | Presentación pública, recorrido de la demo y comandos de desarrollo. |
| .github/assets/ | Capturas de escritorio y móvil para el README. |
| [AGENTS.md](../AGENTS.md) | Convenciones de trabajo y enlaces para agentes. |
| [memory.md](../memory.md) | Contexto actual y próximo paso. |
| PRODUCT.md y DESIGN.md | Alcance del producto y criterios visuales. |
| package.json y pnpm-lock.yaml | Comandos y dependencias reproducibles. |
| pnpm-workspace.yaml | Habilita la instalación de esbuild. |
| vite.config.js | Integra React y Tailwind con Vite. |
| wrangler.jsonc | Configura la publicación de dist y las rutas de React en Cloudflare Workers. |
| index.html | Entrada en español con contenedor de la aplicación. |
| .gitignore | Excluye dependencias, compilación y capturas locales. |
| scripts/portatil.js | Integra los recursos compilados en el HTML para presentación. |

## Código en src/
- main.jsx carga la fuente local, los estilos y el enrutador adecuado para servidor o archivo.
- App.jsx monta la navegación, las rutas y el historial de Mis reservas. Comparte fecha y reservas para que ambas vistas reflejen los mismos turnos.
- pages/Canchas.jsx organiza el mapa y la reserva en `/`. pages/Administracion.jsx presenta la agenda y el reinicio en `/admin`.
- components agrupa [controles y presentación](componentes.md) por tarea.
- data/demo.js define canchas, horarios, tarifas ficticias y agenda inicial.
- reservas/disponibilidad.js resuelve horarios, fechas y conflictos. reservas/almacenamiento.js aísla el acceso al navegador. reservas/useReservas.js comunica los cambios a React.
- styles/index.css reúne Tailwind, colores, adaptación móvil y estados de foco. assets/wally.svg contiene la marca.

## Verificación y archivos generados
[tests](pruebas.md) contiene las pruebas de lógica y de navegador. Vite escribe en dist, y las capturas de pruebas van a .test-output. No editar esos resultados directamente. Las guías y el historial viven en docs.

[Índice](indice.md)
