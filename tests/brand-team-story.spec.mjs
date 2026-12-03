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

test('Bluebell covers the team presentation without overstating final validation', async ({page}) => {
  await page.goto('/projects/bluebell')
  const story=page.locator('.team-implementation')
  for(const term of ['NAT Gateway','2개 가용영역','NLB','3대를 클러스터','Cron','AWS S3','mysqld_exporter','Memory High','Docker Swarm']) await expect(story).toContainText(term)
  await expect(page.locator('.team-role-breakdown dt')).toHaveCount(5)
  await expect(page.locator('.team-role-breakdown')).toContainText('본인')
  await expect(page.locator('#recovery')).toContainText('EventBridge 규칙 2개를 끄고')
})

test('OneReport distinguishes actual AWS PoC from KT G-Cloud proposal', async ({page}) => {
  await page.goto('/projects/onereport')
  await expect(page.locator('.team-implementation').first()).toContainText('실제 분석은 규칙 기반')
  await expect(page.locator('.team-role-breakdown dt')).toHaveCount(4)
  const proposal=page.locator('.onereport-proposal')
  for(const term of ['Managed KS','AI Foundry','Blue-Green','Idempotency-Key','설계 구상','검증 결과가 아닙니다']) await expect(proposal).toContainText(term)
  await expect(page.locator('.onereport-scope-table')).toBeVisible()
})

test('Labbit explains whole-team service, ownership, deployment, observability and DR boundaries', async ({page}) => {
  await page.goto('/projects/labbit')
  const story=page.locator('.team-implementation')
  for(const term of ['Image·Size 매핑','Valkey','Reconciliation','SHA-256','Cost Anomaly Detection','PreSync','Tailscale','Loki','Tempo','CloudTrail','Warm Standby','공식 통합 RTO/RPO는 미측정·미검증']) await expect(story).toContainText(term)
  await expect(page.locator('.team-role-breakdown dt')).toHaveCount(7)
  await expect(page.locator('.team-role-breakdown')).toContainText('Frontend · DR Delivery (본인)')
  await expect(page.locator('#dr')).toContainText('공식 통합 RTO/RPO는 미측정·미검증')
  await expect(page.locator('#flow .story-architecture-node')).toHaveCount(7)
})

for (const width of [1440,768,390,320]) {
  test(`visual case-study diagrams ${width}px: readable connections and no overflow`, async ({page}) => {
    await page.setViewportSize({width,height:1000})
    await page.emulateMedia({colorScheme:'light'})
    for (const [slug,count] of [['durian',1],['bluebell',1],['onereport',1],['labbit',3]]) {
      await page.goto('/projects/'+slug)
      await expect(page.locator('.project-visual')).toHaveCount(count)
      for (const theme of ['light','dark']) {
        if(theme==='dark') await page.getByRole('button',{name:'다크 모드로 변경'}).click()
        await expect(page.locator('html')).toHaveAttribute('data-theme',theme)
        for (const visual of await page.locator('.project-visual').all()) {
          await visual.scrollIntoViewIfNeeded()
          await expect(visual).toBeVisible()
          expect(await visual.evaluate(el=>el.scrollWidth-el.clientWidth)).toBeLessThanOrEqual(2)
          for(const node of await visual.locator('.visual-node').all()) {
            expect(await node.evaluate(el=>el.scrollWidth-el.clientWidth)).toBeLessThanOrEqual(2)
          }
        }
        expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(2)
      }
      await page.getByRole('button',{name:'라이트 모드로 변경'}).click()
    }
  })
}
