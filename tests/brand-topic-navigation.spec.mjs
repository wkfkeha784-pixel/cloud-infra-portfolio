import {test,expect} from '@playwright/test'
for(const [slug,count] of [['durian',2],['bluebell',3],['onereport',2],['labbit',5]]) {
  test(`${slug}: stable team topic deep links, keyboard focus and reload`,async({page})=>{
    await page.goto('/projects/'+slug)
    const nav=page.getByRole('navigation',{name:'팀 구현 주제 바로가기'})
    await expect(nav.getByRole('link')).toHaveCount(count)
    const last=nav.getByRole('link').last()
    const hash=await last.getAttribute('href')
    expect(hash).toContain('#team-')
    const id=hash.split('#')[1]
    await last.focus()
    await last.press('Enter')
    await expect(page).toHaveURL(new RegExp('#'+id+'$'))
    await expect(page.locator('#'+id)).toBeFocused()
    await expect.poll(()=>page.locator('#'+id+'-title').evaluate(el=>el.getBoundingClientRect().top>=document.querySelector('.site-header').getBoundingClientRect().bottom)).toBe(true)
    await page.reload()
    await expect(page.locator('#'+id)).toBeFocused()
    expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(2)
  })
}
