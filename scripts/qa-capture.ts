import { chromium } from '@playwright/test'
import { mkdirSync } from 'node:fs'
import { resolve } from 'node:path'

const base = 'http://127.0.0.1:4187'
const out = resolve(process.env.QA_OUT ?? '.qa')
mkdirSync(out, { recursive: true })

const routes = [
  ['home', '/'],
  ['portugal', '/portugal'],
  ['sporting', '/sporting-cp'],
  ['united', '/manchester-united'],
  ['madrid', '/real-madrid'],
  ['juventus', '/juventus'],
  ['al-nassr', '/al-nassr'],
  ['trophies', '/trophy-room'],
  ['stats', '/statistics'],
  ['timeline', '/timeline'],
  ['social', '/social'],
  ['sources', '/sources'],
] as const

const viewports = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'mobile', width: 390, height: 844 },
]

const browser = await chromium.launch()

for (const viewport of viewports) {
  const context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: 1,
  })

  for (const [name, path] of routes) {
    const page = await context.newPage()
    const errors: string[] = []
    page.on('pageerror', (error) => errors.push(`pageerror: ${error.message}`))
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(`console: ${message.text()}`)
    })
    page.on('requestfailed', (request) =>
      errors.push(`requestfailed: ${request.url()} ${request.failure()?.errorText ?? ''}`),
    )

    await page.goto(base + path, { waitUntil: 'domcontentloaded', timeout: 30000 })
    await page.waitForTimeout(1000)

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    )
    const h1 = await page.locator('h1').first().innerText().catch(() => 'MISSING')
    const height = await page.evaluate(() => document.body.scrollHeight)

    await page.screenshot({
      path: resolve(out, `${viewport.name}-${name}-top.png`),
      fullPage: false,
    })

    const stops = [
      ['mid', 0.45],
      ['bottom', 1],
    ] as const

    for (const [label, ratio] of stops) {
      await page.evaluate(
        (scrollRatio) =>
          window.scrollTo(0, document.body.scrollHeight * scrollRatio - window.innerHeight),
        ratio,
      )
      await page.waitForTimeout(650)
      await page.screenshot({
        path: resolve(out, `${viewport.name}-${name}-${label}.png`),
        fullPage: false,
      })
    }

    const broken = await page.evaluate(() =>
      Array.from(document.images)
        .filter((image) => image.complete && image.naturalWidth === 0)
        .map((image) => image.currentSrc || image.src),
    )

    console.log(
      JSON.stringify({
        viewport: viewport.name,
        route: path,
        h1: h1.slice(0, 90),
        height,
        overflow,
        brokenImages: broken.length,
        errors: errors.filter((error) => !error.includes('favicon')).slice(0, 5),
      }),
    )

    await page.close()
  }

  await context.close()
}

await browser.close()
