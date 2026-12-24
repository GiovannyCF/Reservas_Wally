import { build } from 'vite'
import { writeFileSync } from 'node:fs'

// La compilación portátil inserta los recursos para abrir la demo con file://.
const { output } = await build({ mode: 'portatil' })
const js = output.find((asset) => asset.type === 'chunk' && asset.isEntry)
const css = output.find((asset) => asset.fileName.endsWith('.css'))
const pagina = output.find((asset) => asset.fileName === 'index.html')
const html = pagina.source
  .replace(
    /<script[^>]+src="[^"]+\.js"[^>]*><\/script>/,
    () => '<script type="module">' + js.code.replace(/<\/script/gi, '<\\/script') + '</script>',
  )
  .replace(/<link[^>]+href="[^"]+\.css"[^>]*>/, () => '<style>' + css.source + '</style>')
if (
  !html.includes('<style>') ||
  !html.includes('<script type="module">') ||
  /url\(["']?\/assets\//.test(html)
)
  throw Error('Faltan archivos en la versión portátil.')
writeFileSync('dist/SPORT-3.html', html)
