import { chromium } from 'playwright'
import { preview } from 'vite'
import assert from 'node:assert/strict'
import { mkdir } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'

const salida = '.test-output'
await mkdir(salida, { recursive: true })
const server = await preview({ preview: { host: '127.0.0.1', port: 0 } })
let browser
try {
  browser = await chromium.launch(process.platform === 'win32' ? { channel: 'msedge' } : {})
  for (const [width, height, local] of [
    [1440, 900],
    [390, 844],
    [1024, 768],
    [320, 700],
    [1366, 768, true],
  ]) {
    const page = await browser.newPage({ viewport: { width, height }, locale: 'es-BO' })
    page.setDefaultTimeout(4200)
    const errores = []
    page.on('pageerror', (e) => errores.push(e.message))
    await page.clock.setFixedTime(new Date(2026, 11, 24, 10, 30))
    const btn = (name) => page.getByRole('button', { name, exact: true })
    async function foto(id) {
      await page.evaluate(() => document.fonts.ready)
      await page.waitForTimeout(450)
      await page.screenshot({ path: salida + '/' + width + '-' + id + '.png', fullPage: true })
      assert.ok(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        'Desbordamiento ' + id,
      )
    }
    await page.goto(
      local ? pathToFileURL('dist/Sport-Wally.html').href : server.resolvedUrls.local[0],
    )
    await page.waitForSelector('canvas')
    await foto('inicio')
    await btn('Ampliar mapa').focus()
    await page.keyboard.press('Enter')
    await page.getByRole('dialog').waitFor()
    await page.keyboard.press('Escape')
    await btn('19:00').click()
    await btn('20:00').click()
    await page.locator('.dias button').nth(1).click()
    await btn('20:00').click()
    await btn('Cancha 2 · Disponible').click()
    await btn('Reservar cancha').click()
    await btn('Cancelar').click()
    await btn('Reservar cancha').click()
    await page.getByRole('textbox').fill('Andrea Vargas')
    await btn('Continuar al pago').click()
    await foto('pago')
    await btn('Confirmar pago simulado').click()
    await page.getByText('Reserva confirmada').waitFor()
    await page.getByText('Ver en Administración').click()
    await page.locator('select').selectOption('2')
    await page.getByText('Andrea Vargas').waitFor()
    await foto('agenda')
    await page.getByRole('link', { name: 'Canchas' }).click()
    await page.reload()
    await page.locator('.dias button').nth(1).click()
    assert.ok(await btn('Cancha 2 · Reservada').isDisabled())
    await page.locator('nav button').click()
    await page.getByText(/Andrea Vargas/).waitFor()
    await page.keyboard.press('Escape')
    await page.locator('.admin-link').click()
    await btn('Reiniciar demo').click()
    await btn('Sí, reiniciar').click()
    await page.getByRole('link', { name: 'Canchas' }).click()
    assert.ok(await btn('Cancha 2 · Disponible').isEnabled())
    assert.ok(await page.locator('.marca img').evaluate((img) => img.naturalWidth > 0))
    assert.deepEqual(errores, [])
    console.log('Recorrido correcto', width)
    await page.close()
  }
} finally {
  await browser?.close()
  server.httpServer.close()
}
