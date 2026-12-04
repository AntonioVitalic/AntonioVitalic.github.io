import { expect, test, type Page } from '@playwright/test'

/** Counts how many times the scene inside an element is drawn. */
async function watchScene(page: Page, parent: string) {
  await page.addInitScript((selector) => {
    const scene = { draws: 0 }
    Object.assign(window, { scene })
    for (const method of ['drawArrays', 'drawArraysInstanced'] as const) {
      const draw = WebGL2RenderingContext.prototype[method] as (...args: number[]) => void
      WebGL2RenderingContext.prototype[method] = function (this: WebGL2RenderingContext, ...args: number[]) {
        if ((this.canvas as HTMLCanvasElement).closest(selector)) scene.draws++
        draw.apply(this, args)
      }
    }
  }, parent)

  const draws = () => page.evaluate(() => (window as unknown as { scene: { draws: number } }).scene.draws)
  /** Waits until the scene stops and returns the total. */
  const settled = async () => {
    let total = -1
    await expect.poll(async () => {
      const before = total
      total = await draws()
      return total > 0 && total === before
    }, { intervals: [1000], timeout: 60_000 }).toBe(true)
    return total
  }
  return { draws, settled }
}

let errors: string[]

test.beforeEach(({ page }) => {
  errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()) })
})
test.afterEach(() => expect(errors).toEqual([]))

test('opens in normal mode, even after using game mode', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('html')).toHaveAttribute('data-mode', 'normal')

  await page.getByRole('button', { name: 'Game' }).click()
  await expect(page.locator('.destination')).toHaveCount(4)

  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-mode', 'normal')
  await expect(page.locator('.destination')).toHaveCount(0)
})

test('opens in English and remembers the language and theme', async ({ page, isMobile }) => {
  await page.goto('/')
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(page.locator('#contact').getByRole('link', { name: 'Download resume' })).toHaveAttribute('href', '/cv/Resume_Antonio_Vitalic.pdf')

  if (isMobile) await page.getByRole('button', { name: 'Open menu' }).click()
  await expect(page.getByRole('group', { name: 'Idioma / Language' }).getByRole('button')).toHaveText(['en', 'es'])
  await page.getByRole('button', { name: 'Español' }).click()
  await page.getByRole('button', { name: 'Usar tema claro' }).click()

  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('lang', 'es')
  await expect(page.locator('html')).not.toHaveClass(/dark/)
})

test('supports the keyboard in game mode', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Needs a keyboard')
  await page.goto('/?lang=es&mode=game')
  await expect(page.locator('.destination')).toHaveCount(4)

  await page.keyboard.press('ArrowDown')
  await expect(page.getByRole('button', { name: 'Experiencia' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('heading', { level: 1, name: 'Experiencia' })).toBeFocused()

  await page.keyboard.press('Escape')
  await expect(page.getByRole('button', { name: /^Experiencia.*explorado$/ })).toBeFocused()
  await expect(page.getByRole('status')).toHaveText('Destinos explorados: 1 de 4')
})

test('goes to a section from the phone menu', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'Only phones have this menu')
  await page.goto('/?lang=es')
  await page.getByRole('button', { name: 'Abrir menú' }).click()
  await page.getByRole('dialog').getByRole('link', { name: 'Experiencia' }).click()

  await expect(page.getByRole('dialog')).toBeHidden()
  await expect(page.getByRole('heading', { level: 2, name: 'Experiencia' })).toBeInViewport()
})

test('offers email and the public CV in each language', async ({ page, request }) => {
  await page.goto('/?lang=es')
  await expect(page.locator('#contact').getByRole('link', { name: 'antonio.vitalic@ug.uchile.cl' })).toHaveAttribute('href', 'mailto:antonio.vitalic@ug.uchile.cl')
  await expect(page.locator('#contact').getByRole('link', { name: 'Descargar CV' })).toHaveAttribute('href', '/cv/CV_Antonio_Vitalic.pdf')

  await page.goto('/?lang=en')
  await expect(page.locator('#contact').getByRole('link', { name: 'Download resume' })).toHaveAttribute('href', '/cv/Resume_Antonio_Vitalic.pdf')

  for (const file of ['/cv/CV_Antonio_Vitalic.pdf', '/cv/Resume_Antonio_Vitalic.pdf']) {
    const response = await request.get(file)
    expect(response.ok()).toBe(true)
    expect((await response.body()).subarray(0, 4).toString()).toBe('%PDF')
  }
})

test('shows the name of each destination on the map', async ({ page }) => {
  await page.goto('/?lang=es&mode=game')
  await expect(page.locator('.map-label')).toHaveText(['Proyectos', 'Experiencia', 'Formación', 'Contacto'])

  await page.getByRole('button', { name: 'English' }).click()
  await expect(page.locator('.map-label')).toHaveText(['Projects', 'Experience', 'Background', 'Contact'])
})

test('only draws the home background when the mouse moves', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Needs a mouse')
  const { draws, settled } = await watchScene(page, '.hero')
  await page.goto('/?lang=es')

  const still = await settled()
  await page.mouse.move(700, 250)
  await page.mouse.move(900, 350, { steps: 10 })
  await expect.poll(draws).toBeGreaterThan(still)
  await settled()
})

test('opens destinations from the map', async ({ page }) => {
  await page.goto('/?lang=es&mode=game')
  for (const name of ['Proyectos', 'Experiencia', 'Formación', 'Contacto']) {
    await page.locator('.map-point', { hasText: name }).click()
    await expect(page.getByRole('heading', { level: 1, name })).toBeFocused()
    await page.getByRole('button', { name: 'Volver al mapa' }).click()
  }
  await expect(page.getByRole('status')).toHaveText('¡Mapa completo! Gracias por explorar.')

  // Exploring everything unlocks a secret destination.
  await expect(page.getByRole('link', { name: 'Desbloqueaste un destino secreto' })).toHaveAttribute('href', 'https://users.dcc.uchile.cl/~avitalic/')
  await expect(page.locator('.map-point.secret')).toBeVisible()
})

test('opens the secret page with the Konami code', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Needs a keyboard')
  await page.context().route('https://users.dcc.uchile.cl/**', (route) => route.fulfill({ body: 'ok' }))
  await page.goto('/?lang=es')

  const popup = page.waitForEvent('popup')
  for (const key of ['ArrowUp', 'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a']) {
    await page.keyboard.press(key)
  }
  expect((await popup).url()).toBe('https://users.dcc.uchile.cl/~avitalic/')
})

test('keeps the stars moving', async ({ page, isMobile }) => {
  test.skip(isMobile, 'The stars work the same way on phones')
  const { draws } = await watchScene(page, '.fixed')
  await page.goto('/?lang=es&mode=game')
  await expect(page.locator('.destination')).toHaveCount(4)

  // The opening animation ends after about 8 seconds.
  await page.waitForTimeout(10_000)
  const before = await draws()
  await expect.poll(draws).toBeGreaterThan(before)
})
