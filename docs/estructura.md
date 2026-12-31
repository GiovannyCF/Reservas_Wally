# Estructura de SPORT 3

La aplicación compila desde la raíz. El paquete web y el portátil utilizan el mismo código.

| Archivo o carpeta | Responsabilidad |
|---|---|
| [README.md](../README.md) y [.github/assets](../.github/assets) | Presentación pública y capturas. |
| [AGENTS.md](../AGENTS.md), [memory.md](../memory.md) y [docs/](indice.md) | Producto y diseño, contexto actual, guías y cambios. |
| [package.json](../package.json), pnpm-lock.yaml y pnpm-workspace.yaml | Comandos, dependencias y configuración de pnpm. |
| [index.html](../index.html), [vite.config.js](../vite.config.js) y [scripts/portatil.js](../scripts/portatil.js) | Inicio, compilación y versión de archivo único. |
| [wrangler.jsonc](../wrangler.jsonc) y .gitignore | Publicación estática y exclusiones locales. |
| [src/main.jsx](../src/main.jsx) y [src/App.jsx](../src/App.jsx) | Router web o de archivo, navegación, historial y sesión compartida. |
| [src/pages](../src/pages) | Canchas.jsx coordina la selección y la vista 3D. Administracion.jsx aplica el filtro de deporte y cancha a todas las secciones con fecha. |
| [src/assets](../src/assets) | sport3.png y plano.png aportados por el proyecto. |
| [src/data](../src/data) | canchas.js ubica los campos sobre el plano cuadrado y demo.js define tarifas, nombres y configuración. |
| [src/components](componentes.md) | Interfaz del mapa, reserva, elementos comunes y administración. En mapa/escena3d, [atletaWally.js](../src/components/mapa/escena3d/atletaWally.js) y [EquipoWally.jsx](../src/components/mapa/escena3d/EquipoWally.jsx) definen los jugadores de Wally. |
| [src/reservas](../src/reservas) | disponibilidad.js calcula horarios y precios. motor.js valida cambios y caja. almacenamiento.js lee y persiste. useReservas.js sincroniza React. |
| [src/styles](../src/styles) | index.css importa Tailwind y administracion.css y define los estilos compartidos. |
| [tests](../tests) | reservas.test.js comprueba reglas y recorrido.js automatiza la presentación. |

`dist/`, `.test-output/`, `.wrangler/`, `.pnpm-store/` y `node_modules/` son carpetas locales generadas. No se versionan.

[Índice](indice.md)
