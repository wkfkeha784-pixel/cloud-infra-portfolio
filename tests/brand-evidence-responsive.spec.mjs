import { test, expect } from '@playwright/test'
import fs from 'node:fs/promises'

const shots = {
  durian: [['durian-admission-panel.svg',1528,655],['durian-kafka-panel.svg',1032,378]],
  bluebell: [['bluebell-message-panel.svg',714,280],['bluebell-target-healthy.webp',1653,220],['replacement-target-healthy.svg',240,114],['bluebell-cpu-memory-panel.svg',1455,299]],
}

test.beforeAll(async () => { await fs.mkdir('artifacts/screenshots', { recursive: true }) })
for (const width of [1440,768,390,320]) {
  for (const [slug, images] of Object.entries(shots)) {
    test(`brand evidence ${slug} ${width}px: intrinsic cap, aspect ratio and file links`, async ({page}) => {
      await page.setViewportSize({width,height:1000})
      await page.goto('/projects/' + slug)
      for (const [file,w,h] of images) {
        const shot = page.locator(`img.evidence-image[src$="/${file}"]`)
        await shot.scrollIntoViewIfNeeded()
        await expect.poll(() => shot.evaluate(img => img.complete && img.naturalWidth > 0)).toBe(true)
        const box = await shot.boundingBox()
        expect(box.width).toBeLessThanOrEqual(w+1)
        expect(Math.abs(box.height - box.width*h/w)).toBeLessThanOrEqual(2)
        expect(box.x).toBeGreaterThanOrEqual(-1)
        expect(box.x+box.width).toBeLessThanOrEqual(width+1)
        const figure = shot.locator('..')
        await expect(figure.locator('figcaption .evidence-original-link')).toHaveAttribute('href',await shot.getAttribute('data-source-image'))
        await expect(figure.locator('figcaption .evidence-original-link')).toHaveAttribute('target','_blank')
        const source=await shot.getAttribute('data-source-image')
        const displayed=await shot.getAttribute('src')
        const largeLink=figure.locator('.evidence-panel-link')
        if(source!==displayed){
          await expect(largeLink).toHaveAttribute('href',displayed)
          await expect(largeLink).toHaveAttribute('target','_blank')
          expect((await page.request.get(displayed)).ok()).toBe(true)
        }else await expect(largeLink).toHaveCount(0)
        await expect(figure.locator('figcaption')).toContainText(`${w} × ${h} px`)
        if (width===1440 && w>1000) expect(box.width).toBeGreaterThanOrEqual(850)
        if (file.endsWith('.webp')) expect(await shot.evaluate(img=>img.naturalWidth)).toBe(w)
        await figure.screenshot({path:`artifacts/screenshots/brand-${slug}-${width}-${file}.png`})
      }
      expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(2)
    })
  }
}
