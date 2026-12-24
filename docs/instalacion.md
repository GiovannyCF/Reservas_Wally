# Cómo presentar y ejecutar SPORT 3

## Presentación sin servidor
Abrir **dist/SPORT-3.html** con Edge o Chrome. Se puede copiar ese único archivo a otro equipo. Contiene los estilos, el código, la escena 3D, el plano, la fuente y el logo. Solo la apertura de WhatsApp requiere conexión. El navegador debe permitir el almacenamiento local. Al abrirlo como archivo, Administración usa la dirección `#/admin`.

## Desarrollo
Instalar Node.js 22.12 o superior y pnpm. El proyecto se probó en Windows con Node 24 y pnpm 12. Desde Sport_Wally ejecutar:

```sh
pnpm install
pnpm dev
```

Abrir el enlace local que imprime Vite. Para preparar otra entrega:

```sh
pnpm test
pnpm build
pnpm preview
```

La compilación regenera dist, incluido el HTML portátil. Usar siempre el mismo archivo o la misma dirección del servidor al mostrar las dos vistas. Un archivo local, el servidor de desarrollo y el de previsualización pueden tener almacenes diferentes.

En un servidor web se debe redirigir la carga directa de `/admin` a index.html. Las guías se leen desde la raíz del proyecto y quedan fuera de la compilación.

## Cloudflare Workers desde GitHub

Conecta el repositorio `GiovannyCF/Reservas_Wally` a Workers Builds desde la raíz del repositorio. Usa la rama de producción `main` y el nombre `reservas-wally`, que coincide con [wrangler.jsonc](../wrangler.jsonc).

| Campo | Valor |
| --- | --- |
| Comando de compilación | `pnpm run build` |
| Comando de implementación | `npx wrangler deploy` |
| Comando de vista previa | `npx wrangler preview` |

La configuración de Wrangler publica el contenido generado en `dist/` y sirve `index.html` en las navegaciones directas a `/admin`. El proyecto fija la versión de pnpm en package.json. No requiere variables de aplicación ni credenciales de pago.

Antes de subir cambios se puede ejecutar `pnpm build` y después `npx wrangler deploy --dry-run`. Para probar las rutas localmente, usa `npx wrangler dev --local`. Tras implementar, abre el enlace de Cloudflare, entra en Administración y recarga la página. La agenda es pública si se deja desactivado Cloudflare Access. Utiliza solo datos ficticios.

Referencias de Cloudflare sobre [Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/) y [rutas de aplicaciones React](https://developers.cloudflare.com/workers/static-assets/routing/single-page-application/).

Ver [pruebas](pruebas.md) · [Índice](indice.md)
