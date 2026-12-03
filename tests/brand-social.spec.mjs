import { test, expect } from '@playwright/test'
import { createHash } from 'node:crypto'

test('portfolio social preview has a stable versioned PNG and correct metadata', async ({ page, request }) => {
  const path = '/social/jaradom-portfolio-v1.png'
  const url = 'https://cloud-infra-portfolio.vercel.app' + path
  const response = await request.get(path)
  expect(response.ok()).toBe(true)
  expect(response.headers()['content-type']).toContain('image/png')
  const bytes = await response.body()
  expect(bytes.subarray(0, 8).toString('hex')).toBe('89504e470d0a1a0a')
  expect(bytes.readUInt32BE(16)).toBe(1200)
  expect(bytes.readUInt32BE(20)).toBe(630)
  expect(createHash('sha256').update(bytes).digest('hex')).toBe('5edcdc10606ba5700d643b66edd934d4c1a7128a2bd07bf32279216853adef5c')
  for (const path of ['/', '/projects/durian', '/projects/bluebell', '/projects/onereport', '/projects/labbit']) {
    await page.goto(path)
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', url)
    await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute('content', url)
    await expect(page.locator('meta[property="og:image:width"]')).toHaveAttribute('content', '1200')
    await expect(page.locator('meta[property="og:image:height"]')).toHaveAttribute('content', '630')
    await expect(page.locator('meta[property="og:image:alt"]')).toHaveAttribute('content', /jaradom/)
  }
})
