import { test, expect } from '@playwright/test'
import fs from 'node:fs/promises'
test.beforeAll(async()=>{await fs.mkdir('artifacts/screenshots',{recursive:true})})
for (const width of [1440,768,390,320]) {
  for (const [slug,count] of [['durian',1],['bluebell',1],['onereport',1],['labbit',3]]) {
    test(`visual ${slug} ${width}px: both themes, readable connections, no overflow`, async ({page}) => {
      test.setTimeout(60_000)
      await page.setViewportSize({width,height:1000})
      await page.emulateMedia({colorScheme:'light'})
      await page.goto('/projects/'+slug)
      await expect(page.locator('.project-visual')).toHaveCount(count)
      for (const theme of ['light','dark']) {
        if(theme==='dark') await page.getByRole('button',{name:'다크 모드로 변경'}).click()
        await expect(page.locator('html')).toHaveAttribute('data-theme',theme)
        const figures=await page.locator('.project-visual').all()
        for (const [index,visual] of figures.entries()) {
          await visual.scrollIntoViewIfNeeded()
          await expect(visual).toBeVisible()
          expect(await visual.evaluate(el=>el.scrollWidth-el.clientWidth)).toBeLessThanOrEqual(2)
          for(const node of await visual.locator('.visual-node').all()) {
            expect(await node.evaluate(el=>el.scrollWidth-el.clientWidth)).toBeLessThanOrEqual(2)
          }
          if(width===1440||width===390) await visual.screenshot({style:'.site-header,.skip-link{visibility:hidden!important}',path:`artifacts/screenshots/visual-${slug}-${theme}-${width}-${index+1}.png`})
        }
        expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(2)
        if(theme==='light'&&(width===1440||width===390)) {
          for(const img of await page.locator('main img').all()) if(await img.isVisible()) {
            await img.scrollIntoViewIfNeeded()
            await expect.poll(()=>img.evaluate(el=>el.complete&&el.naturalWidth>0)).toBe(true)
          }
          await page.evaluate(()=>window.scrollTo(0,0))
          await page.screenshot({path:`artifacts/screenshots/theme-light-projects-${slug}-${width}-full.png`,fullPage:true})
        }
      }
    })
  }
}
