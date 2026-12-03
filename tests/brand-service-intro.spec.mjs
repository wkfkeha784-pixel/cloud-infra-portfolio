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
  for (const [slug] of cases) {
    await page.goto('/projects/'+slug)
    const hero = page.locator('.project-hero')
    await expect(hero.locator('.project-detail-summary')).toHaveCount(1)
    const heroTerms = {durian:'Kafka 비동기 처리',bluebell:'방명록 서비스를 운영하고',onereport:'복합사고 신고부터 기관 배정',labbit:'AWS와 기관 OpenStack을 연결한 실습 플랫폼'}
    await expect(hero.locator('.project-detail-summary')).toContainText(heroTerms[slug])
    await expect(hero.locator('.durian-highlights, .bluebell-highlights').locator('strong').first()).toBeVisible()
    await expect(page.locator('.project-quick-read')).toHaveCount(0)
    await expect(page.locator('#overview .project-metadata')).toBeVisible()
    await expect(page.locator('#overview .check-list').first()).toBeVisible()
  }
  await page.goto('/projects/bluebell')
  await expect(page.locator('h1')).toContainText('방명록 웹 서비스 기반 하이브리드 인프라 구축')
  await expect(page.locator('#recovery')).toContainText('EventBridge 규칙 2개를 끄고 복구 경로를 통제 실행')
})
