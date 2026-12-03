import { test, expect } from '@playwright/test'

test('home and detail introductions explain the service before the technical results', async ({ page }) => {
  await page.goto('/')
  const cases = [
    ['durian', '수강신청 요청이 몰릴 때 대기열'],
    ['bluebell', '방명록 서비스를 운영하고'],
    ['onereport', '복합사고 신고부터 대응기관 배정'],
    ['labbit', '학생이 브라우저에서 실습 VM에 접속'],
  ]
  for (const [slug, description] of cases) {
    const card = page.locator(`article[aria-labelledby="project-${slug}-title"]`)
    await expect(card.locator('.project-subtitle')).toContainText(description)
    await expect(card.locator('.project-role')).toBeVisible()
    await expect(card.locator('.project-results li').first()).toBeVisible()
  }
  await expect(page.locator('#project-bluebell-title')).toHaveText('방명록 웹 서비스 기반 하이브리드 인프라 구축')
  await expect(page.locator('article[aria-labelledby="project-bluebell-title"] .project-architecture-summary')).toHaveText('AWS Web/WAS와 Local DB를 연결한 하이브리드 3-Tier 구성')
  await expect(page.locator('.project-card .project-architecture-summary')).toHaveCount(4)
  for (const [slug, description] of cases) {
    await page.goto('/projects/'+slug)
    const quick = page.locator('.project-quick-read')
    await expect(quick.locator('.project-quick-item').first()).toContainText(description)
    await expect(quick.locator('.project-quick-item').nth(2).locator('dd')).not.toHaveText('')
  }
  await page.goto('/projects/bluebell')
  await expect(page.locator('h1')).toContainText('방명록 웹 서비스 기반 하이브리드 인프라 구축')
  await expect(page.locator('#recovery')).toContainText('EventBridge 규칙 2개를 끄고 복구 경로를 통제 실행')
})
