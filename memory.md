# Estado de Sport Wally
## 2026-12-24 · Demo lista para presentar
El mapa, el pago simulado, Mis reservas y Administración comparten datos locales. No hay cobros reales ni sincronización de equipos. Las guías están en docs y no forman parte de la web.

README.md presenta el proyecto para GitHub y usa cuatro capturas de .github/assets. Al publicar, incluir esta carpeta y el logotipo de src/assets. Se validaron 51 referencias locales, pnpm test y pnpm build. En la última comprobación de la interfaz, Edge completó el recorrido a 320, 390, 1024 y 1440 px con servidor y a 1366 px con el archivo portátil.

Para presentar, abrir dist/Sport-Wally.html o ejecutar pnpm preview. Elegir mañana a las 20:00, cancha 2. Para repetir, usar Administración y Reiniciar demo. Las tarifas, el horario y los ejemplos son ficticios y están en src/data/demo.js. El plano original se basa en la descripción de la referencia, sin verificación visual del video.

## Cloudflare Workers
La configuración de reservas-wally está en wrangler.jsonc. Se verificaron la compilación, el despliegue simulado y las rutas con Wrangler local. Para la primera publicación desde main, seguir la sección de Cloudflare de docs/instalacion.md y comprobar el enlace público que entregue el panel. Los datos de la demo se mantienen separados por navegador y origen.
