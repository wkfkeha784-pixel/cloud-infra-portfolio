import { test, expect } from '@playwright/test'

for (const width of [1440, 768, 390, 320]) {
  test(`jaradom phase 1 home ${width}px: brand and compact reading layout`, async ({ page }) => {
    await page.setViewportSize({ width, height: 1000 })
    await page.goto('/', { waitUntil: 'networkidle' })
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('박희철')
    const logo = page.locator('.site-header .brand img')
    await expect(logo).toBeVisible()
    expect(await logo.evaluate(img => img.complete && img.naturalWidth > 0)).toBe(true)
    await expect(page.locator('.site-header .brand')).toContainText('jaradom')
    await expect(page.locator('link[rel=icon]')).toHaveAttribute('href', '/favicon.svg')
    await expect(page.locator('.home-page .hero-actions a[href="https://wkfkeha784-pixel.github.io/"]')).toBeVisible()
    const cards = page.locator('.home-page .project-card')
    await expect(cards).toHaveCount(4)
    for (const card of await cards.all()) {
      expect(await card.evaluate(el => {
        const s = getComputedStyle(el)
        return s.display === 'block' && s.boxShadow === 'none' && s.borderRadius === '0px' && s.backgroundImage === 'none'
      })).toBe(true)
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(2)
  })
}
