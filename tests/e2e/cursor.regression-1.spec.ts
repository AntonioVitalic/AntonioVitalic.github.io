import { expect, test } from '@playwright/test'

test.skip(({ isMobile }) => isMobile, 'Needs a mouse')

// Regression: slow frames used to throw the target off screen.
test('keeps the target next to the mouse when frames are slow', async ({ page }) => {
  // Every frame seems to take 50 ms, as on a slow computer.
  await page.addInitScript(() => {
    const request = window.requestAnimationFrame.bind(window)
    let real = 0
    let slow = 0
    window.requestAnimationFrame = (callback) => request((now) => {
      if (now !== real) {
        real = now
        slow += 50
      }
      callback(slow)
    })
  })
  await page.goto('/?lang=es&mode=game')
  await expect(page.locator('.destination')).toHaveCount(4)

  await page.mouse.move(900, 600)
  await page.mouse.move(1000, 650, { steps: 5 })
  const distance = await page.evaluate(async () => {
    for (let i = 0; i < 30; i++) await new Promise(requestAnimationFrame)
    const corners = [...document.querySelectorAll('body > [aria-hidden="true"] > span')].slice(0, 4)
    const points = corners.map((corner) => new DOMMatrix(getComputedStyle(corner).transform))
    const x = points.reduce((sum, point) => sum + point.e, 0) / points.length
    const y = points.reduce((sum, point) => sum + point.f, 0) / points.length
    return Math.hypot(x - 1000, y - 650)
  })
  expect(distance).toBeLessThan(2)
})

// Regression: the custom cursor hid the real one, so slow frames also delayed the mouse.
test('keeps the normal cursor visible in game mode', async ({ page }) => {
  await page.goto('/?lang=es&mode=game')
  await expect(page.locator('.destination')).toHaveCount(4)
  await page.mouse.move(900, 600)
  await page.mouse.move(1000, 650)

  await expect(page.locator('body > [aria-hidden="true"]')).not.toHaveCSS('opacity', '0')
  await expect(page.locator('body')).not.toHaveCSS('cursor', 'none')
})

// Regression: the star background drew more pixels than the screen needed.
test('draws the star background with no more pixels than the page', async ({ page }) => {
  await page.goto('/?lang=es&mode=game')
  await expect(page.locator('.destination')).toHaveCount(4)

  const sizes = await page.locator('.fixed canvas').evaluate((canvas: HTMLCanvasElement) => ({
    drawn: canvas.width * canvas.height,
    page: canvas.clientWidth * canvas.clientHeight,
  }))
  expect(sizes.drawn).toBeLessThanOrEqual(sizes.page)
})
