import { test, expect } from '@playwright/test'

// A 320px desktop window can have only 305px of usable width when a
// classic vertical scrollbar consumes 15px. Use a 305px viewport as a
// deterministic lower-bound case even on overlay-scrollbar CI runners.
for (const path of ['/', '/projects/durian', '/projects/bluebell', '/projects/onereport', '/projects/labbit']) {
  test(`narrow viewport: ${path} fits actual client width`, async ({ page }) => {
    await page.setViewportSize({ width: 305, height: 800 })
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    await page.goto(path, { waitUntil: 'networkidle' })
    await expect(page.locator('main h1')).toBeVisible()
    await page.evaluate(() => document.fonts.ready)

    const assertFits = async () => {
      const geometry = await page.evaluate(() => {
        const root = document.documentElement
        return {
          client: root.clientWidth,
          scroll: root.scrollWidth,
          body: document.body.getBoundingClientRect().width,
          rootOverflow: getComputedStyle(root).overflowX,
          bodyOverflow: getComputedStyle(document.body).overflowX
        }
      })
      expect(geometry.client).toBeGreaterThan(0)
      expect(geometry.client).toBeLessThanOrEqual(305)
      expect(geometry.scroll - geometry.client, JSON.stringify(geometry)).toBeLessThanOrEqual(2)
      expect(geometry.body - geometry.client).toBeLessThanOrEqual(1)
      expect(['hidden', 'clip']).not.toContain(geometry.rootOverflow)
      expect(['hidden', 'clip']).not.toContain(geometry.bodyOverflow)
    }

    await assertFits()
    await page.keyboard.press('Tab')
    await expect(page.locator('.skip-link')).toBeFocused()
    const menu = page.locator('.menu-button')
    await menu.click()
    await expect(menu).toHaveAttribute('aria-expanded', 'true')
    await assertFits()
    await page.keyboard.press('Escape')
    await expect(menu).toHaveAttribute('aria-expanded', 'false')
    await expect(menu).toBeFocused()

    await page.locator('.theme-toggle').click()
    await assertFits()
    expect(errors).toEqual([])
  })
}
