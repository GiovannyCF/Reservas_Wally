# Cómo presentar y ejecutar Sport Wally

## Presentación sin servidor
Abrir **dist/Sport-Wally.html** con Edge o Chrome. Se puede copiar ese único archivo a otro equipo. Contiene los estilos, el código, la fuente y el logo. El navegador debe permitir el almacenamiento local. Al abrirlo como archivo, Administración usa la dirección `#/admin`.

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

Ver [pruebas](pruebas.md) · [Índice](indice.md)
