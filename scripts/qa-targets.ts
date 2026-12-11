import { chromium } from '@playwright/test'
import { mkdirSync } from 'node:fs'
import { resolve } from 'node:path'

const base = 'http://127.0.0.1:4187'
const out = resolve(process.env.QA_OUT ?? '.qa')
mkdirSync(out, { recursive: true })

const browser = await chromium.launch()

const targets = [
  { path: '/', selector: '.prologue', name: 'home-prologue' },
  { path: '/sporting-cp', selector: '.sporting-season__list', name: 'sporting-season' },
  { path: '/real-madrid', selector: '.honours-grid', name: 'madrid-honours' },
  { path: '/sources', selector: '.research-facts', name: 'sources-research' },
] as const

for (const viewport of [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'mobile', width: 390, height: 844 },
]) {
  const context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: 1,
  })
  const page = await context.newPage()

  for (const target of targets) {
    await page.goto(base + target.path, { waitUntil: 'networkidle' })
    const element = page.locator(target.selector).first()
    await element.scrollIntoViewIfNeeded()
    await page.waitForTimeout(500)
    await element.screenshot({
      path: resolve(out, `${viewport.name}-${target.name}.png`),
    })
  }

  // Interactions: desktop nav panel, drawer on mobile, lightbox on both.
  await page.goto(base + '/', { waitUntil: 'networkidle' })
  if (viewport.name === 'desktop') {
    await page.getByRole('button', { name: 'Career', exact: true }).click()
    await page.waitForTimeout(450)
    await page.screenshot({ path: resolve(out, 'desktop-nav-panel.png') })
    await page.keyboard.press('Escape')
  }
  if (viewport.name === 'mobile') {
    await page.getByRole('button', { name: /Open navigation/ }).click()
    await page.waitForTimeout(450)
    await page.screenshot({ path: resolve(out, 'mobile-drawer.png') })
    await page.keyboard.press('Escape')
  }

  await page.goto(base + '/portugal', { waitUntil: 'networkidle' })
  const trigger = page.getByRole('button', { name: /^View larger:/ }).first()
  await trigger.scrollIntoViewIfNeeded()
  await trigger.click()
  await page.waitForTimeout(600)
  await page.screenshot({ path: resolve(out, `${viewport.name}-lightbox.png`) })
  await page.keyboard.press('Escape')

  const film = page.getByRole('button', { name: /Play verified official film/ }).first()
  await film.scrollIntoViewIfNeeded()
  await film.click()
  await page.waitForTimeout(800)
  await page.screenshot({ path: resolve(out, `${viewport.name}-film-modal.png`) })
  await page.keyboard.press('Escape')

  await context.close()
}

await browser.close()
console.log('targeted captures complete')
