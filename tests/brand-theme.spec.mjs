import { test, expect } from '@playwright/test'
import fs from 'node:fs/promises'
test.beforeAll(async () => { await fs.mkdir('artifacts/screenshots', { recursive: true }) })
for (const width of [1440,390,320]) {
  test(`jaradom theme ${width}px: all routes, persistence and unchanged evidence pixels`, async ({ page }) => {
    await page.setViewportSize({width,height:1000})
    await page.emulateMedia({colorScheme:'light'})
    await page.goto('/')
    await expect(page.locator('html')).toHaveAttribute('data-theme','light')
    await page.getByRole('button',{name:'다크 모드로 변경'}).click()
    await expect(page.locator('html')).toHaveAttribute('data-theme','dark')
    for (const slug of ['', 'projects/durian','projects/bluebell','projects/onereport','projects/labbit']) {
      await page.goto('/'+slug)
      await expect(page.locator('html')).toHaveAttribute('data-theme','dark')
      await expect(page.locator('h1')).toBeVisible()
      const colors=await page.evaluate(()=>{
        const rgb = s => (s.match(/[\d.]+/g)||[]).map(Number)
        const luma = c => c.slice(0,3).map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0)
        const heading=document.querySelector('h1')
        const text=luma(rgb(getComputedStyle(heading).color))
        let bg
        for(let el=heading;el;el=el.parentElement){const a=rgb(getComputedStyle(el).backgroundColor);if(a.length===3||a[3]===1){bg=luma(a);break}}
        return {bg,ratio:(Math.max(text,bg)+.05)/(Math.min(text,bg)+.05)}
      })
      expect(colors.bg).toBeLessThan(.1)
      expect(colors.ratio).toBeGreaterThanOrEqual(4.5)
      expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(2)
      for (const img of await page.locator('img.evidence-image').all()) expect(await img.evaluate(el=>getComputedStyle(el).filter)).toBe('none')
      await page.screenshot({path:`artifacts/screenshots/theme-dark-${slug.replace('/','-')||'home'}-${width}.png`})
      // The first viewport cannot establish readability in the long project document.
      // Load each evidence image before a full-page capture; never alter its pixels.
      for (const img of await page.locator('main img').all()) {
        if (await img.isVisible()) {
          await img.scrollIntoViewIfNeeded()
          await expect.poll(() => img.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true)
        }
      }
      const contrastAudit = await page.evaluate(() => {
        const rgb = s => (s.match(/[\\d.]+/g)||[]).map(Number)
        const luma = c => c.slice(0,3).map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0)
        const issues = []
        let checked=0, skipped=0
        for(const el of document.querySelectorAll('main h1,main h2,main h3,main h4,main p,main li,main dt,main dd,main figcaption,main td,main th,main a')){
          const ownText=[...el.childNodes].filter(n=>n.nodeType===Node.TEXT_NODE).map(n=>n.textContent).join(' ').trim()
          if(!ownText || !el.getClientRects().length) continue
          const s=getComputedStyle(el)
          if(s.visibility!=='visible'||s.display==='none')continue
          let bg
          for(let node=el;node;node=node.parentElement){
            const ns=getComputedStyle(node)
            if(ns.backgroundImage!=='none') break
            const v=rgb(ns.backgroundColor)
            if(v.length===3||v[3]===1){bg=luma(v);break}
            if(v[3]>0)break
          }
          const fg=rgb(s.color)
          if(bg===undefined||fg.length<3||(fg.length===4&&fg[3]!==1)){skipped++;continue}
          const f=luma(fg),ratio=(Math.max(f,bg)+.05)/(Math.min(f,bg)+.05)
          checked++
          if(ratio<4.5)issues.push({text:ownText.slice(0,100),ratio:Number(ratio.toFixed(2)),tag:el.tagName,foreground:s.color})
        }
        return {checked,skipped,issues}
      })
      expect(contrastAudit.checked).toBeGreaterThan(0)
      await fs.writeFile(`artifacts/screenshots/theme-dark-${slug.replace('/','-')||'home'}-${width}-contrast.json`,JSON.stringify(contrastAudit,null,2))
      if (width !== 320) {
        await page.evaluate(()=>window.scrollTo(0,0))
        await page.screenshot({path:`artifacts/screenshots/theme-dark-${slug.replace('/','-')||'home'}-${width}-full.png`,fullPage:true})
      }
    }
    await page.getByRole('button',{name:'라이트 모드로 변경'}).click()
    await page.reload()
    await expect(page.locator('html')).toHaveAttribute('data-theme','light')
  })
}
test('jaradom initial theme follows system when no saved override',async({page})=>{
  await page.emulateMedia({colorScheme:'dark'})
  await page.goto('/')
  await expect(page.locator('html')).toHaveAttribute('data-theme','dark')
})
