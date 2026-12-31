<h1 align="center">SPORT 3 · Reservas de canchas</h1>

<p align="center">
  <strong>Fútbol 5 y Wally en Miraflores, Tarija</strong><br>
  React 19 · JavaScript · Tailwind CSS · Three.js · Vite
</p>

<p align="center">
  <a href="#recorrido">Probar una reserva</a> ·
  <a href="#instalacion">Instalación</a> ·
  <a href="#portatil">Demo portátil</a> ·
  <a href="docs/indice.md">Documentación</a>
</p>

![Vista nocturna del complejo SPORT 3 con seis canchas y el selector de fecha y hora](.github/assets/canchas.png)

Elige un horario y explora las seis canchas desde arriba. Al seleccionar una, la cámara se acerca y muestra una jugada en 3D. Organiza el equipo, calcula el aporte por persona y consulta la misma reserva desde la agenda del encargado.

> [!NOTE]
> Prototipo con pagos simulados. Las reservas y los ajustes se guardan en `localStorage` (`sport3.demo.v1`) en el mismo navegador y origen; no se modifica el almacén anterior de Sport Wally. El panel administrativo es público y los dispositivos no comparten datos. Usa nombres ficticios.

<a id="recorrido"></a>
## Prueba una reserva

1. Elige **mañana a las 20:00** y selecciona **Wally 2**. En la demo inicial una hora cuesta Bs 60.
2. Pulsa **Reservar cancha**, indica un nombre de ejemplo y ajusta la cantidad de jugadores. Con ocho jugadores, el aporte es Bs 7,50 por persona.
3. Pulsa **Continuar** y confirma la seña simulada de Bs 30 en el QR de demostración. Puedes copiar la invitación desde **Mis reservas**.
4. Abre **Administración → Agenda**, pulsa **Vóley** y elige **Wally 2**. La reserva muestra un saldo de Bs 30. En **Reservas** puedes cobrarlo o gestionar la cancelación.
5. Para repetir la presentación, usa **Reiniciar demo** en Administración. Se restablecen también los precios, los ajustes y la caja.

<details>
  <summary><strong>Ver el recorrido en móvil</strong></summary>

  <p align="center">
    <img src=".github/assets/mapa-movil.png" width="31%" align="top" alt="Vista en 3D de Wally 2 en el celular">
    <img src=".github/assets/pago-movil.png" width="31%" align="top" alt="Confirmación con QR de demostración">
    <img src=".github/assets/agenda-movil.png" width="31%" align="top" alt="Agenda de Wally 2 con el turno de las 20 h">
  </p>
</details>

## Panel administrativo

En `/admin` puedes consultar ocupación e ingresos, gestionar las reservas y revisar la caja. Filtra por **Todas**, **Fútbol** o **Vóley** y por una cancha específica; el filtro se aplica a las cifras, la agenda y las reservas. Configura horarios, tarifas y mantenimiento por cancha. Elige entre seña, pago completo por QR o pago en cancha y activa la aprobación manual para probar el bloqueo temporal.

<a id="instalacion"></a>
## Instalación

Usa **Node.js 22.12 o superior** y la versión de pnpm indicada en [package.json](package.json).

```sh
git clone https://github.com/GiovannyCF/Reservas_Wally.git
cd Reservas_Wally
pnpm install
pnpm dev
```

Abre la dirección que muestra Vite. Para ver el modelo 3D se necesita WebGL 2. Si falta, el plano sigue permitiendo reservar.

<a id="portatil"></a>
## Presentación sin conexión

Ejecuta `pnpm build` y abre **`dist/SPORT-3.html`** en Edge o Chrome. Puedes copiar ese archivo a otro equipo. Incluye la escena, las imágenes y las fuentes. Para enviar invitaciones mediante WhatsApp se necesita conexión.

| Comando | Resultado |
| --- | --- |
| `pnpm test` | Comprueba la disponibilidad, los estados, los cobros y la persistencia. |
| `pnpm build` | Genera la web y la versión portátil en `dist/`. |
| `pnpm preview` | Sirve la aplicación compilada localmente. |
| `pnpm test:ui` | Recorre las dos vistas con Playwright después de compilar. |

[Instalación y despliegue en Cloudflare](docs/instalacion.md) · [Guía de pruebas](docs/pruebas.md) · [Estructura](docs/estructura.md) · [Historial](docs/cambios.md)
