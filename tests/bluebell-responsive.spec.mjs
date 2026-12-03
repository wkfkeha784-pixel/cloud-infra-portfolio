import { test, expect } from '@playwright/test'
import fs from 'node:fs/promises'

test.beforeAll(async () => {
  await fs.mkdir('artifacts/screenshots', { recursive: true })
})

for (const width of [1440, 768, 390, 320]) {
  test(`Bluebell ${width}px: reading order, proof, keyboard and return journey`, async ({ page }) => {
    await page.setViewportSize({ width, height: 1000 })
    const errors = []
    page.on('pageerror', (error) => errors.push(error.message))
    await page.goto('/', { waitUntil: 'networkidle' })
    await page.locator('.featured-project-list .project-case-link').nth(1).focus()
    await page.keyboard.press('Enter')
    await expect(page).toHaveURL(/\/projects\/bluebell$/)
    await expect(page.locator('main h1')).toBeFocused()
    await expect(page.getByRole('heading', { level: 1 })).toContainText('방명록 웹 서비스 기반 하이브리드 인프라 구축')
    await expect(page.locator('.project-detail-summary')).toContainText('방명록 서비스를 운영하고')
    await expect(page.locator('.project-detail-summary')).toContainText('서비스 복구와 모니터링 정상화')
    await page.evaluate(() => document.fonts.ready)

    const toc = page.getByRole('navigation', { name: 'Bluebell 사례 목차' })
    const sections = page.locator('.bluebell-section')
    await expect(toc.getByRole('link')).toHaveCount(6)
    await expect(sections).toHaveCount(6)
    await expect(page.locator('.bluebell-case')).toHaveCount(3)
    await expect(page.locator('.bluebell-case details[open]')).toHaveCount(0)
    await expect(page.locator('#overview').getByText('프로젝트 Team Lead', { exact: true })).toBeVisible()
    await expect(page.locator('#architecture')).toContainText('Local · On-Premise')
    await expect(page.locator('#architecture .story-architecture-node')).toHaveCount(6)
    await expect(page.locator('.bluebell-case img')).toHaveCount(3)
    await expect.poll(() => page.locator('.bluebell-case img').evaluateAll(images => images.every(img => img.complete && img.naturalWidth > 0))).toBe(true)

    for (const id of ['overview', 'architecture', 'web-was', 'recovery', 'monitoring', 'closing']) {
      await toc.locator(`a[href$="#${id}"]`).click()
      const section = page.locator(`#${id}`)
      await expect(section).toBeFocused()
      await expect(section.locator('h2')).toBeInViewport()
      await expect.poll(() => section.locator('h2').evaluate(element => element.getBoundingClientRect().top >= document.querySelector('.site-header').getBoundingClientRect().bottom)).toBe(true)
    }
    const recovery = page.locator('#recovery')
    await toc.locator('a[href$="#recovery"]').focus()
    await page.keyboard.press('Enter')
    await expect(recovery).toBeFocused()
    await expect(recovery.locator('.bluebell-case-copy').filter({ hasText: '수행·검증' })).toContainText('7/13 최종 시험에서는 EventBridge 규칙 2개를 끄고 복구 경로를 통제 실행')
    await expect(recovery.locator('.bluebell-case-copy').filter({ hasText: '복구 이벤트 경로' })).toContainText('EC2 상태 이벤트 → EventBridge → SSM')
    await expect(recovery.locator('.bluebell-case-result')).toContainText('Target Group healthy')
    await expect(recovery.locator('details')).toHaveCount(0)
    await expect(recovery.locator('img')).toBeVisible()
    await expect(recovery.locator('figcaption')).toContainText('교체된 인스턴스의 Target Group 정상 상태')
    await expect(recovery.locator('.bluebell-case-result')).toBeVisible()

    await page.reload({ waitUntil: 'networkidle' })
    await expect(page).toHaveURL(/#recovery$/)
    await expect(recovery).toBeFocused()
    await toc.locator('a[href$="#monitoring"]').click()
    await expect(page.locator('#monitoring')).toBeFocused()
    await page.goBack()
    await expect(page).toHaveURL(/#recovery$/)
    await expect(recovery).toBeFocused()
    await expect.poll(() => recovery.locator('h2').evaluate(element => {
      const top = element.getBoundingClientRect().top
      const headerBottom = document.querySelector('.site-header').getBoundingClientRect().bottom
      return top >= headerBottom && top <= headerBottom + 100
    })).toBe(true)
    await page.screenshot({ path: `artifacts/screenshots/bluebell-${width}-recovery.png` })
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(2)
    await page.screenshot({ path: `artifacts/screenshots/bluebell-${width}-full.png`, fullPage: true })

    await page.getByRole('link', { name: /Selected Projects/ }).focus()
    await page.keyboard.press('Enter')
    await expect(page).toHaveURL(/\/#projects$/)
    await expect(page.locator('#projects')).toBeFocused()
    await page.locator('.featured-project-list .project-case-link').nth(1).click()
    await page.locator('.next-project a').focus()
    await page.keyboard.press('Enter')
    await expect(page).toHaveURL(/\/projects\/onereport$/)
    await expect(page.locator('main h1')).toBeFocused()
    expect(errors).toEqual([])
  })
}
