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
    const sidebar = page.getByRole('navigation',{name:'포트폴리오 목차'})
    if(width===1440){
      await expect(sidebar).toBeVisible()
      await expect(sidebar.getByRole('link')).toHaveCount(6)
      await sidebar.getByRole('link',{name:'대표 프로젝트',exact:true}).click()
      await expect(page.locator('#projects')).toBeFocused()
      await expect.poll(()=>page.locator('.home-toc').evaluate(el=>Math.abs(el.getBoundingClientRect().top-104))).toBeLessThanOrEqual(2)
      await sidebar.getByRole('link',{name:'소개',exact:true}).click()
      await expect(page.locator('#intro')).toBeFocused()
    }else await expect(sidebar).toBeHidden()
    // A flex item with specified inline-flex is blockified to computed flex.
    // Verify the flex formatting and actual link geometry, not its outer display spelling.
    const actions = page.locator('.home-page .hero-actions')
    const actionLinks = actions.locator('a')
    await expect(actionLinks).toHaveCount(4)
    for (const link of await actionLinks.all()) await expect(link).toBeVisible()
    const layout = await actions.evaluate(el => {
      const parent = getComputedStyle(el), bounds = el.getBoundingClientRect()
      return {
        display: parent.display, align: parent.alignItems, wrap: parent.flexWrap,
        left: bounds.left, right: bounds.right,
        items: Array.from(el.querySelectorAll('a'), link => {
          const s = getComputedStyle(link), r = link.getBoundingClientRect()
          return { display: s.display, align: s.alignItems, justify: s.justifyContent,
            top: r.top, bottom: r.bottom, left: r.left, right: r.right,
            height: r.height, width: r.width, lineHeight: s.lineHeight }
        })
      }
    })
    expect(layout.display).toBe('flex')
    expect(layout.align).toBe('center')
    expect(layout.wrap).toBe('wrap')
    expect(layout.items).toHaveLength(4)
    const minHeight = width <= 760 ? 44 : 36
    for (const item of layout.items) {
      expect(['flex', 'inline-flex']).toContain(item.display)
      expect(item.align).toBe('center')
      expect(item.justify).toBe('center')
      expect(item.width).toBeGreaterThan(0)
      expect(item.height).toBeGreaterThanOrEqual(minHeight - 0.5)
      expect(Math.abs(item.height - layout.items[0].height)).toBeLessThanOrEqual(2)
      expect(item.lineHeight).toBe(layout.items[0].lineHeight)
      expect(item.left).toBeGreaterThanOrEqual(layout.left - 1)
      expect(item.right).toBeLessThanOrEqual(layout.right + 1)
    }
    for (let i = 0; i < layout.items.length; i++) {
      const a = layout.items[i]
      for (const b of layout.items.slice(i + 1)) {
        if (b.top < a.bottom && a.top < b.bottom) {
          expect(Math.abs(a.top - b.top)).toBeLessThanOrEqual(2)
          expect(Math.abs(a.bottom - b.bottom)).toBeLessThanOrEqual(2)
          // The existing CSS defines an 18px column gap and an 8px row gap.
          expect(b.left - a.right).toBeGreaterThanOrEqual(17)
        } else {
          expect(b.top - a.bottom).toBeGreaterThanOrEqual(7)
        }
      }
    }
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
