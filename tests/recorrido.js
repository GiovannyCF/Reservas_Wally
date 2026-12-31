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
  browser = await chromium.launch({
    channel: process.platform === 'win32' ? 'msedge' : undefined,
    args: ['--enable-unsafe-swiftshader'],
  })
  for (const [width, height, local] of [
    [1440, 900],
    [390, 844],
    [1024, 768],
    [320, 700],
    [1366, 768, true],
  ]) {
    console.log('Verificando', width)
    const page = await browser.newPage({
      viewport: { width, height },
      locale: 'es-BO',
      hasTouch: width === 390,
      reducedMotion: width === 320 ? 'reduce' : 'no-preference',
    })
    page.setDefaultTimeout(10000)
    const errores = []
    page.on('pageerror', (e) => {
      console.error(e.message)
      errores.push(e.message)
    })
    await page.clock.setFixedTime(new Date(2026, 11, 24, 10, 30))
    const btn = (name) => page.getByRole('button', { name, exact: true })
    async function foto(id) {
      await page.evaluate(() => document.fonts.ready)
      await page.waitForTimeout(450)
      await page.screenshot({
        path: salida + '/' + width + '-' + id + '.png',
        fullPage: !(await page.locator('dialog').count()),
      })
      assert.ok(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        'Desbordamiento ' + id,
      )
    }
    if (local) await page.context().setOffline(true)
    await page.goto(local ? pathToFileURL('dist/SPORT-3.html').href : server.resolvedUrls.local[0])
    await page.waitForSelector('canvas')
    await page.waitForTimeout(1500)
    await foto('inicio')
    assert.equal(await page.locator('.escena canvas').count(), 1)
    const escena = await page.locator('.escena').boundingBox()
    assert.ok(Math.abs(escena.width - escena.height) < 1, 'El plano debe conservar su proporción')
    assert.equal(await btn('Ver en 3D').count(), 0)
    if (width >= 1024) {
      const mapa = await page.locator('.mapa').boundingBox()
      const panel = await page.locator('.panel').boundingBox()
      assert.ok(panel.width >= 300 && panel.width <= 442, 'Tu reserva debe mantenerse compacto')
      assert.ok(mapa.width > panel.width, 'El mapa debe ser el protagonista en escritorio')
      assert.ok(
        panel.x - (mapa.x + mapa.width) <= 28,
        'No debe haber un hueco excesivo entre el mapa y Tu reserva',
      )
      assert.ok(panel.y + panel.height <= height, 'Tu reserva debe caber completo en pantalla')
      assert.ok(mapa.y + mapa.height <= height, 'El plano completo debe caber en pantalla')
      assert.ok(
        Math.abs(panel.height - mapa.height) < 2 && Math.abs(panel.y - mapa.y) < 2,
        'Tu reserva debe alinearse en alto con el mapa',
      )
      if (width >= 1440) assert.ok(escena.width >= 640, 'El mapa debe verse grande en escritorio')
      if (width === 1366) assert.ok(escena.width >= 500, 'El mapa debe aprovechar la altura')
    }
    const dialog = page.getByRole('dialog')
    const admin = page.getByRole('link', { name: 'Administración', exact: true })
    const inicio = page.getByRole('link', { name: 'Reservar cancha', exact: true })
    const selector = (name) => page.getByLabel(name, { exact: true })
    const primerTurno = page.locator('.registro').filter({ hasText: 'Equipo Norte' })
    const pulsar = async (nombre) => btn(nombre).click()
    await btn('Ampliar mapa').focus()
    await page.keyboard.press('Enter')
    await btn('Reducir mapa').waitFor()
    await page.keyboard.press('Escape')
    await btn('Ampliar mapa').waitFor()
    assert.equal(await btn('Fútbol 2 · Reservada').getAttribute('aria-disabled'), 'true')
    if (width === 1440) {
      const futbol = btn('Fútbol 1 · Disponible')
      const { x, y } = await futbol.boundingBox()
      // Mide solo el césped, lejos del borde, del marcador y del precio superpuesto.
      const cesped = () =>
        page.screenshot({ clip: { x: x + 45, y: y + 12, width: 65, height: 36 } })
      const apagada = await cesped()
      await futbol.hover()
      await page.waitForTimeout(850)
      await foto('iluminada')
      assert.ok(!(await cesped()).equals(apagada), 'El reflector debe iluminar el césped')
      assert.equal(await btn('Volver al mapa').count(), 0)
      await pulsar('Fútbol 1 · Disponible')
      await page.waitForTimeout(1800)
      await foto('futbol')
      await pulsar('Volver al mapa')
      await page.waitForTimeout(1100)
    }
    await page.locator('.dias button').nth(1).click()
    await pulsar('Wally')
    await btn('Wally 2 · Disponible').focus()
    if (width === 390) await btn('Wally 2 · Disponible').tap()
    else await page.keyboard.press('Enter')
    await btn('Volver al mapa').waitFor()
    if (width === 1440 || width === 390) {
      await page.waitForTimeout(1900)
      await foto('detalle')
    }
    assert.equal(await selector('Cancha').inputValue(), 'w2')
    await pulsar('Reservar cancha')
    await page.getByPlaceholder('Usa un nombre de ejemplo').fill('Equipo Norte')
    await pulsar('Continuar')
    await dialog.getByRole('img').waitFor()
    assert.match(await dialog.innerText(), /Bs 30/)
    await foto('pago')
    await pulsar('Confirmar pago simulado')
    await dialog.getByText('Confirmada', { exact: true }).waitFor()
    assert.match(
      await dialog.getByRole('link', { name: 'Invitar por WhatsApp' }).getAttribute('href'),
      /^https:\/\/wa.me/,
    )
    await dialog.getByRole('link', { name: 'Ver en Administración' }).click()
    await primerTurno.waitFor()
    assert.match(await primerTurno.innerText(), /Saldo Bs 30/)
    if (width === 1440 || width === 390) {
      const cancha = selector('Filtrar por cancha')
      const nombres = () => page.locator('.registro strong').allTextContents()
      const todas = await nombres()
      assert.ok(todas.some((s) => s.startsWith('Fútbol')))
      assert.ok(todas.some((s) => s.startsWith('Wally')))
      await pulsar('Fútbol')
      assert.deepEqual(
        await nombres(),
        todas.filter((s) => s.startsWith('Fútbol')),
      )
      assert.equal(await cancha.locator('option').count(), 4)
      await cancha.selectOption('f2')
      assert.deepEqual(
        await nombres(),
        todas.filter((s) => s.startsWith('Fútbol 2')),
      )
      await pulsar('Vóley')
      assert.deepEqual(
        await nombres(),
        todas.filter((s) => s.startsWith('Wally')),
      )
      await foto('voley')
      await pulsar('Nueva reserva')
      assert.equal(await dialog.getByLabel('Cancha', { exact: true }).inputValue(), 'w1')
      await page.keyboard.press('Escape')
      await pulsar('Agenda')
      assert.deepEqual(await page.locator('thead th').allTextContents(), [
        'Hora',
        'Wally 1',
        'Wally 2',
        'Wally 3',
      ])
      await pulsar('Todas')
      assert.equal(await cancha.locator('option').count(), 7)
      await pulsar('Reservas')
      assert.deepEqual(await nombres(), todas)
    }
    await selector('Filtrar por cancha').selectOption('w2')
    await pulsar('Agenda')
    await page.getByText('Equipo Norte', { exact: true }).waitFor()
    await foto('agenda')
    await page.reload()
    await btn('Agenda').waitFor()
    await inicio.click()
    await page.locator('.dias button').nth(1).click()
    await btn('Wally 2 · Reservada').waitFor()
    await page.getByRole('button', { name: /Mis reservas/ }).click()
    await dialog.getByText(/Equipo Norte/).waitFor()
    await page.keyboard.press('Escape')
    await admin.click()
    await primerTurno.getByText('Cobrar saldo').click()
    await pulsar('Confirmar')
    await primerTurno.getByText(/Saldo Bs 0$/).waitFor()
    await primerTurno.getByText('Cancelar').click()
    await pulsar('Confirmar')
    await primerTurno.getByText('Cancelada').waitFor()
    if (width === 1440 || width === 390) {
      await pulsar('Caja')
      await page.getByText('Hoy', { exact: true }).click()
      await page.getByText('Devolución', { exact: true }).waitFor()
      await pulsar('Estadísticas')
      await foto('estadisticas')
      await pulsar('Configuración')
      await page.getByLabel('Confirmación').selectOption('manual')
      await page.getByLabel('Modalidad de pago').selectOption('cancha')
      await pulsar('Guardar configuración')
      await page.getByText('Configuración guardada').waitFor()
      await inicio.click()
      await pulsar('Wally')
      await pulsar('Reservar cancha')
      await page.getByPlaceholder('Usa un nombre de ejemplo').fill('Equipo Sur')
      await pulsar('Continuar')
      await pulsar('Enviar solicitud')
      await dialog.getByText(/En revisión ·/).waitFor()
      await dialog.getByRole('link', { name: 'Ver en Administración' }).click()
      await pulsar('Resumen')
      await pulsar('Aprobar')
      await pulsar('Confirmar')
      await pulsar('Reservas')
      const sur = page.locator('.registro').filter({ hasText: 'Equipo Sur' })
      await sur.getByText('Confirmada').waitFor()
      await sur.getByText('Editar').click()
      await page.getByPlaceholder('Nombre de ejemplo').fill('Otro nombre')
      await pulsar('Guardar reserva')
      await page.getByText(/Otro nombre/).waitFor()
    }
    await pulsar('Reiniciar demo')
    await pulsar('Sí, reiniciar')
    await inicio.click()
    await page.locator('.dias button').nth(1).click()
    await btn('Wally 2 · Disponible').waitFor()
    assert.deepEqual(errores, [])
    await page.close()
  }
  // Sin aceleración gráfica, la reserva sigue disponible con tacto y movimiento reducido.
  const movil = await browser.newPage({
    viewport: { width: 375, height: 812 },
    hasTouch: true,
    isMobile: true,
    reducedMotion: 'reduce',
  })
  movil.setDefaultTimeout(8000)
  await movil.addInitScript(() => {
    const obtener = HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext = function (tipo, ...args) {
      return tipo.startsWith('webgl') ? null : obtener.call(this, tipo, ...args)
    }
  })
  await movil.clock.setFixedTime(new Date(2026, 11, 24, 10, 30))
  await movil.goto(server.resolvedUrls.local[0])
  await movil.getByRole('button', { name: 'Wally 2 · Disponible' }).tap()
  assert.equal(await movil.getByLabel('Cancha', { exact: true }).inputValue(), 'w2')
  assert.equal(await movil.locator('.escena canvas').count(), 0)
  await movil.getByRole('button', { name: 'Reservar cancha', exact: true }).tap()
  await movil.getByPlaceholder('Usa un nombre de ejemplo').fill('Equipo táctil')
  await movil.getByRole('button', { name: 'Continuar' }).tap()
  await movil.getByRole('button', { name: 'Confirmar pago simulado' }).tap()
  await movil.getByRole('dialog').getByText('Confirmada', { exact: true }).waitFor()
  await movil.close()
  console.log('Plano táctil sin WebGL verificado')
} finally {
  await browser?.close()
  server.httpServer.close()
}
