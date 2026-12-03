import { test, expect } from '@playwright/test'
test('team project features, deployment flow and evidence scope are readable without a future-task ending', async ({page}) => {
  for (const slug of ['durian','bluebell','onereport','labbit']) {
    await page.goto('/projects/'+slug)
    await expect(page.locator('.team-implementation')).toBeVisible()
    await expect(page.locator('.implementation-features dt').first()).toBeVisible()
    await expect(page.locator('.implementation-flow ol li').first()).toBeVisible()
    await expect(page.locator('.implementation-scope').first()).toBeVisible()
    await expect(page.getByRole('heading',{name:'다음 검증 과제',exact:true})).toHaveCount(0)
  }
  await page.goto('/projects/durian')
  await expect(page.locator('.team-implementation')).toContainText('CAPTCHA')
  await expect(page.locator('.team-implementation')).toContainText('Jenkins Poll SCM')
  await expect(page.locator('#load-scaling')).toContainText('DB 300건 Commit')
  await expect(page.locator('#evidence figcaption')).toContainText('직접 증빙과는 구분')
  await page.goto('/projects/bluebell')
  await expect(page.locator('#recovery')).toContainText('EventBridge 규칙 2개를 끄고')
})
