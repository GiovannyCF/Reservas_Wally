<p align="center">
  <img src="src/assets/wally.svg" width="72" alt="">
</p>

<h1 align="center">Sport Wally</h1>

<p align="center">
  <strong>Reservas de canchas de Wally en un mapa interactivo</strong><br>
  React · JavaScript · Tailwind CSS · Vite
</p>

<p align="center">
  <a href="#recorrido">Probar una reserva</a> ·
  <a href="#instalacion">Instalación</a> ·
  <a href="#portatil">Demo portátil</a> ·
  <a href="docs/indice.md">Documentación</a>
</p>

![Mapa de Sport Wally con cuatro canchas y el selector de fecha y hora. La cancha 2 está seleccionada para las 20:00.](.github/assets/canchas.png)

Al cambiar la fecha o la hora, las luces del mapa muestran qué canchas están en uso o reservadas. Las canchas libres quedan apagadas y se identifican con un punto verde. Puedes seleccionar una, simular el pago de la seña y ver el mismo turno en la agenda del complejo.

> [!NOTE]
> Sport Wally es un prototipo con datos ficticios y pagos simulados. Las reservas se guardan en `localStorage` y se conservan al recargar la página en el mismo navegador. La demo funciona sin backend, cuentas de usuario ni sincronización entre dispositivos.

<a id="recorrido"></a>
## Prueba una reserva

1. En **Canchas**, elige mañana a las **20:00** y selecciona la **cancha 2**.
2. Pulsa **Reservar cancha**, escribe un nombre de ejemplo y confirma la seña simulada de Bs 40.
3. Abre **Administración** desde la confirmación y filtra por la cancha 2. Verás el nombre, el horario, la seña y el saldo.
4. Vuelve a **Canchas**. El turno aparece iluminado y bloqueado. También puedes consultarlo en **Mis reservas**.

Para repetir el recorrido, usa **Administración → Reiniciar demo**. Se eliminan las reservas añadidas y se mantienen los turnos de ejemplo.

<details>
  <summary><strong>Ver el recorrido en móvil</strong></summary>

  <p align="center">
    <img src=".github/assets/mapa-movil.png" width="31%" align="top" alt="Selección de cancha y horario en móvil">
    <img src=".github/assets/pago-movil.png" width="31%" align="top" alt="Resumen del turno y confirmación del pago simulado">
    <img src=".github/assets/agenda-movil.png" width="31%" align="top" alt="Agenda de la cancha 2 con la reserva de las 20:00 resaltada">
  </p>
</details>

<a id="instalacion"></a>
## Instalación

Necesitas **Node.js 22.12 o superior** y **pnpm**. El proyecto se probó con Node.js 24 y pnpm 12.

```sh
git clone https://github.com/GiovannyCF/Reservas_Wally.git
cd Reservas_Wally
pnpm install
pnpm dev
```

Abre la dirección local que muestra Vite. La ruta `/` contiene el mapa y las reservas. En `/admin` puedes consultar la agenda por fecha y cancha.

<a id="portatil"></a>
## Demo portátil

Para presentar el proyecto sin conexión, ejecuta `pnpm build` y abre **`dist/Sport-Wally.html`** en Edge o Chrome. Puedes copiar ese único archivo a otro equipo. El archivo incluye la interfaz, los estilos y las fuentes. Las reservas permanecen en el navegador donde se crearon.

## Desarrollo y pruebas

| Comando | Resultado |
| --- | --- |
| `pnpm dev` | Inicia el servidor de desarrollo. |
| `pnpm test` | Comprueba fechas, disponibilidad, reservas duplicadas y almacenamiento. |
| `pnpm build` | Genera la aplicación web y el archivo portátil en `dist/`. |
| `pnpm preview` | Sirve la aplicación compilada en un servidor local. |
| `pnpm test:ui` | Prueba el recorrido completo con Playwright después de compilar. |

Las pruebas de interfaz usan Edge en Windows. En otros sistemas, instala Chromium con `pnpm exec playwright install chromium`. Consulta la [guía de pruebas](docs/pruebas.md) para repetir el recorrido manualmente.

## Guía del código

| Si quieres cambiar… | Empieza por… |
| --- | --- |
| Horarios, precios o reservas de ejemplo | [Datos de la demo](src/data/demo.js) |
| El dibujo de las canchas y la iluminación | [Mapa interactivo](src/components/mapa/escena.js) |
| Las reglas que evitan reservas duplicadas | [Disponibilidad](src/reservas/disponibilidad.js) |
| Las vistas de cliente y administración | [Páginas](src/pages/) |

[Índice de guías](docs/indice.md) · [Estructura del proyecto](docs/estructura.md) · [Historial de cambios](docs/cambios.md)
