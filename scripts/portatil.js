// Empaqueta la entrada única de Vite para que la presentación no necesite un servidor.
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
const leer = (ruta) => readFileSync(join('dist', ruta))
const entrada = leer('index.html').toString()
const html = entrada
  .replace(/<script[^>]+src="([^"]+\.js)"[^>]*><\/script>/, (_, ruta) => {
    const js = leer(ruta)
      .toString()
      .replace(/<\/script/gi, '<\\/script')
    return '<script type="module">' + js + '</script>'
  })
  .replace(/<link[^>]+href="([^"]+\.css)"[^>]*>/, (_, ruta) => {
    const css = leer(ruta)
      .toString()
      .replace(
        /url\(["']?(\/assets\/[^)"']+\.woff2)["']?\)/g,
        (__, fuente) => 'url(data:font/woff2;base64,' + leer(fuente).toString('base64') + ')',
      )
    return '<style>' + css + '</style>'
  })
  .replace(
    /href="(\/assets\/[^"]+\.svg)"/g,
    (_, ruta) => 'href="data:image/svg+xml;base64,' + leer(ruta).toString('base64') + '"',
  )
if (
  !html.includes('<style>') ||
  !html.includes('<script type="module">') ||
  html.includes('/assets/manrope-')
)
  throw new Error('No se pudo empaquetar la página completa')
writeFileSync('dist/Sport-Wally.html', html)
