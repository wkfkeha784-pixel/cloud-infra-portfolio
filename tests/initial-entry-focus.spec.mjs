import { test, expect } from '@playwright/test'

const frames = page => page.evaluate(() => new Promise(resolve =>
  requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
))

test('fresh hashless document: first Tab starts at skip link on home and each detail', async ({ page }) => {
  for (const path of ['/', '/projects/durian', '/projects/bluebell', '/projects/onereport', '/projects/labbit']) {
    await page.goto(path, { waitUntil: 'networkidle' })
    await expect(page.locator('main h1')).toBeVisible()
    await frames(page)
    expect(await page.evaluate(() => document.activeElement === document.body)).toBe(true)
    await page.keyboard.press('Tab')
    await expect(page.locator('.skip-link')).toBeFocused()
    await page.keyboard.press('Tab')
    await expect(page.locator('.site-header .brand')).toBeFocused()
  }
})

test('initial fragment and reload preserve anchor focus; SPA history and same hash still work', async ({ page }) => {
  await page.goto('/#projects', { waitUntil: 'networkidle' })
  await expect(page.locator('#projects')).toBeFocused()
  await page.reload({ waitUntil: 'networkidle' })
  await expect(page.locator('#projects')).toBeFocused()

  await page.goto('/projects/labbit#validation', { waitUntil: 'networkidle' })
  const validation = page.locator('#validation')
  await expect(validation).toBeFocused()
  await page.reload({ waitUntil: 'networkidle' })
  await expect(validation).toBeFocused()
  const toc = page.getByRole('navigation', { name: 'Labbit 사례 목차' })
  const same = toc.locator('a[href$="#validation"]')
  const before = await page.evaluate(() => history.length)
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
  await same.focus()
  await same.press('Enter')
  await expect(validation).toBeFocused()
  await expect.poll(() => validation.locator('h2').evaluate(el => {
    const top = el.getBoundingClientRect().top
    const bottom = document.querySelector('.site-header').getBoundingClientRect().bottom
    return top >= bottom && top <= bottom + 100
  })).toBe(true)
  expect(await page.evaluate(() => history.length)).toBe(before)

  await page.getByRole('link', { name: /Selected Projects/ }).click()
  await expect(page).toHaveURL(/\/#projects$/)
  await expect(page.locator('#projects')).toBeFocused()
  await page.locator('.project-case-link[href="/projects/labbit"]').click()
  await expect(page).toHaveURL(/\/projects\/labbit$/)
  await expect(page.locator('main h1')).toBeFocused()
  await toc.locator('a[href$="#validation"]').click()
  await expect(validation).toBeFocused()
  await page.goBack()
  await expect(page).toHaveURL(/\/projects\/labbit$/)
  await expect(page.locator('main h1')).toBeFocused()
  await page.goBack()
  await expect(page).toHaveURL(/\/#projects$/)
  await expect(page.locator('#projects')).toBeFocused()
  await page.goForward()
  await expect(page.locator('main h1')).toBeFocused()
  await page.goForward()
  await expect(page).toHaveURL(/#validation$/)
  await expect(validation).toBeFocused()
})

test('return to initial hashless pathname is a client navigation, not another initial entry', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' })
  await page.locator('.project-case-link[href="/projects/labbit"]').click()
  await expect(page.locator('main h1')).toBeFocused()
  await page.goBack()
  await expect(page).toHaveURL(/\/$/)
  await expect(page.locator('main h1')).toBeFocused()
  await page.goForward()
  await expect(page).toHaveURL(/\/projects\/labbit$/)
  await expect(page.locator('main h1')).toBeFocused()
})

test('newer focus wins when route restoration frame is delayed', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' })
  await frames(page)
  // Delay real callbacks until the route has committed and another control
  // has received focus. Do not replace the production focus implementation.
  await page.evaluate(() => {
    const request = window.requestAnimationFrame.bind(window)
    const cancel = window.cancelAnimationFrame.bind(window)
    const pending = new Map()
    let id = -1
    window.requestAnimationFrame = callback => {
      const next = id--
      pending.set(next, callback)
      return next
    }
    window.cancelAnimationFrame = handle => {
      if (handle < 0) pending.delete(handle)
      else cancel(handle)
    }
    window.__wpFocusFrameCount = () => pending.size
    window.__wpReleaseFocusFrames = () => {
      window.requestAnimationFrame = request
      window.cancelAnimationFrame = cancel
      for (const callback of pending.values()) request(callback)
      pending.clear()
    }
    document.querySelector('.project-case-link[href="/projects/labbit"]').click()
  })
  try {
    await expect.poll(() => page.evaluate(() =>
      location.pathname === '/projects/labbit' &&
      !!document.querySelector('.next-project a') &&
      window.__wpFocusFrameCount() > 0
    )).toBe(true)
    await page.evaluate(() => document.querySelector('.next-project a').focus())
  } finally {
    await page.evaluate(() => window.__wpReleaseFocusFrames())
  }
  await frames(page)
  await expect(page.locator('.next-project a')).toBeFocused()
})
