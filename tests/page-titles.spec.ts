import { expect, test } from '@playwright/test'

const baseURL = process.env.QA_BASE_URL || 'http://127.0.0.1:4173'
const homeTitle = '박희철 | Cloud Infrastructure Engineer'
const projects = [
  ['durian', 'Team Durian'],
  ['bluebell', 'Bluebell'],
  ['onereport', 'OneReport'],
  ['labbit', 'Labbit'],
] as const

test('each project has its own tab title on direct navigation and reload', async ({ page }) => {
  await page.goto(baseURL)
  await expect(page).toHaveTitle(homeTitle)
  for (const [slug, name] of projects) {
    await page.goto(new URL('/projects/' + slug, baseURL).href)
    await expect(page).toHaveTitle(name + ' | 박희철 포트폴리오')
    await page.reload()
    await expect(page).toHaveTitle(name + ' | 박희철 포트폴리오')
  }
})

test('tab title follows client-side navigation and browser history', async ({ page }) => {
  await page.goto(baseURL)
  await page.locator('a[href="/projects/durian"]').first().click()
  await expect(page).toHaveTitle('Team Durian | 박희철 포트폴리오')
  await page.locator('.next-project a[href="/projects/bluebell"]').click()
  await expect(page).toHaveTitle('Bluebell | 박희철 포트폴리오')
  await page.goBack()
  await expect(page).toHaveTitle('Team Durian | 박희철 포트폴리오')
  await page.goBack()
  await expect(page).toHaveTitle(homeTitle)
  await page.goForward()
  await expect(page).toHaveTitle('Team Durian | 박희철 포트폴리오')
})

test('unknown project route does not retain a previous project title', async ({ page }) => {
  await page.goto(new URL('/projects/unknown-project-title-test', baseURL).href)
  await expect(page.getByRole('heading', { name: 'Project not found' })).toBeVisible()
  await expect(page).toHaveTitle(homeTitle)
})
