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
    const alignment = await page.locator('.hero-actions a').evaluateAll(links=>links.map(link=>{
      const s=getComputedStyle(link),r=link.getBoundingClientRect()
      return {display:s.display,align:s.alignItems,top:r.top,bottom:r.bottom,lineHeight:s.lineHeight}
    }))
    for(const item of alignment){expect(item.display).toBe('inline-flex');expect(item.align).toBe('center')}
    for(const a of alignment)for(const b of alignment)if(Math.abs(a.top-b.top)<2)expect(Math.abs(a.bottom-b.bottom)).toBeLessThanOrEqual(2)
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
