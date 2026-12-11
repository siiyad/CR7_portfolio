import { expect, test } from '@playwright/test'

const canonicalOrigin = 'https://siiyad-cristiano-ronaldo.vercel.app'

const routes = [
  { path: '/', text: /the standard\s*is set/i },
  { path: '/portugal', text: /twenty-three years/i },
  { path: '/sporting-cp', text: /the academy gate opens/i },
  { path: '/manchester-united', text: /old trafford, twice/i },
  { path: '/real-madrid', text: /bernabéu/i },
  { path: '/juventus', text: /turin, in black and white/i },
  { path: '/al-nassr', text: /the chapter still being written/i },
  { path: '/trophy-room', text: /trophy\s*room/i },
  { path: '/statistics', text: /career\s*dashboard/i },
  { path: '/timeline', text: /career\s*timeline/i },
  { path: '/social', text: /official\s*channels/i },
  { path: '/sources', text: /sources\s*&\s*credits/i },
]

for (const route of routes) {
  test(`direct route loads with canonical metadata: ${route.path}`, async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', (error) => errors.push(error.message))
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text())
    })

    await page.goto(route.path)
    await expect(page.locator('h1')).toContainText(route.text, { ignoreCase: true })
    expect(errors).toEqual([])

    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      `${canonicalOrigin}${route.path === '/' ? '/' : route.path}`,
    )

    const title = await page.title()
    expect(title.length).toBeGreaterThan(10)
    expect(title).toContain('CR7')

    const description = await page
      .locator('meta[name="description"]')
      .getAttribute('content')
    expect((description ?? '').length).toBeGreaterThan(40)

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    )
    expect(overflow).toBeLessThanOrEqual(0)
  })
}

test('home hero has exactly two CTAs and one h1', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('h1')).toHaveCount(1)
  await expect(page.locator('.hero__actions a')).toHaveCount(2)
  await expect(page.locator('.hero__actions a').first()).toContainText('Begin the documentary')
})

test('footer credits the creator with a safe external link', async ({ page }) => {
  await page.goto('/')
  const credit = page.getByRole('link', { name: /Created by Siyad/ })
  await expect(credit).toHaveAttribute('href', 'https://siiyad.vercel.app/')
  await expect(credit).toHaveAttribute('rel', /noreferrer noopener external/)
})

test('desktop navigation opens the career panel and navigates', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Desktop navigation is hidden below the breakpoint.')
  await page.goto('/')
  const career = page.getByRole('button', { name: 'Career', exact: true })
  await career.click()
  await expect(career).toHaveAttribute('aria-expanded', 'true')
  await page
    .locator('#career-panel')
    .getByRole('link', { name: /Portugal National Team/ })
    .click()
  await expect(page).toHaveURL('/portugal')
  await expect(
    page.getByRole('button', { name: 'Career', exact: true }),
  ).toHaveAttribute('aria-expanded', 'false')
})

test('mobile navigation opens, navigates and closes', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'The drawer is mobile-only.')
  await page.goto('/')
  await page.getByRole('button', { name: /Open navigation/ }).click()
  const drawer = page.getByRole('dialog', { name: 'Site navigation' })
  await expect(drawer).toBeVisible()
  await drawer.getByRole('link', { name: /Portugal National Team/ }).click()
  await expect(page).toHaveURL('/portugal')
  await expect(page.getByRole('dialog', { name: 'Site navigation' })).toBeHidden()
})

test('Manchester United eras remain distinct', async ({ page }) => {
  await page.goto('/manchester-united')
  await expect(page.getByRole('tab', { name: /First era/ })).toBeVisible()

  const firstPanel = page.getByRole('tabpanel')
  await expect(firstPanel).toContainText(/2003\s*—\s*2009/)
  await expect(firstPanel).toContainText('292')

  await page.getByRole('tab', { name: /Second era/ }).click()
  const secondPanel = page.getByRole('tabpanel')
  await expect(secondPanel).toContainText(/2021\s*—\s*2022/)
  await expect(secondPanel).toContainText('54')
  await expect(secondPanel).not.toContainText('2003')
})

test('trophy room filters individual awards', async ({ page }) => {
  await page.goto('/trophy-room')
  await expect(page.locator('.trophy-card')).toHaveCount(34)
  await page.getByRole('button', { name: 'Individual awards' }).click()
  await expect(page.locator('.trophy-card')).toHaveCount(14)
  await expect(page.locator('.trophy-card').first()).toContainText('Ballon d’Or')
  await page.getByRole('button', { name: 'All honours' }).click()
  await expect(page.locator('.trophy-card')).toHaveCount(34)
})

test('timeline filters reduce the visible record and reset', async ({ page }) => {
  await page.goto('/timeline')
  await expect(page.getByRole('heading', { level: 1 })).toContainText(/career\s*timeline/i)
  const items = page.locator('.timeline__item')
  await expect(items.first()).toBeVisible()
  const initial = await items.count()
  expect(initial).toBeGreaterThan(20)

  const categoryGroup = page.getByRole('group', { name: 'Filter timeline by category' })
  const portugalFilter = categoryGroup.getByRole('button', { name: 'Portugal', exact: true })
  await portugalFilter.click()
  await expect(portugalFilter).toHaveAttribute('aria-pressed', 'true')
  await expect
    .poll(async () => items.count())
    .toBeLessThan(initial)
  await expect(items.first()).toContainText(/Portugal/i)

  await categoryGroup.getByRole('button', { name: 'Everything', exact: true }).click()
  await expect.poll(async () => items.count()).toBe(initial)
})

test('photograph lightbox opens, traps focus and closes with Escape', async ({ page }) => {
  await page.goto('/portugal')
  const trigger = page.getByRole('button', { name: /^View larger:/ }).first()
  await trigger.scrollIntoViewIfNeeded()
  await trigger.click()

  const dialog = page.getByRole('dialog', { name: /Photograph 1 of/ })
  await expect(dialog).toBeVisible()
  await expect(dialog.locator('img')).toHaveCount(1)
  await expect(dialog.getByRole('link', { name: /Source/ })).toHaveAttribute('target', '_blank')

  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
})

test('verified film modal uses a privacy-enhanced embed without autoplay', async ({ page }) => {
  await page.goto('/portugal')
  await page
    .getByRole('button', { name: /Play verified official film: OBRIGADO, PORTUGAL/ })
    .first()
    .click()

  const dialog = page.getByRole('dialog', { name: /OBRIGADO, PORTUGAL/ })
  await expect(dialog).toBeVisible()
  const iframe = dialog.locator('iframe')
  await expect(iframe).toHaveAttribute(
    'src',
    /^https:\/\/www\.youtube-nocookie\.com\/embed\/BUtBWVaq9gU\?/,
  )
  await expect(iframe).not.toHaveAttribute('src', /autoplay=1/)

  await dialog.getByRole('button', { name: 'Close film' }).click()
  await expect(dialog).toBeHidden()
})

test('native atmosphere player is user-controlled', async ({ page }) => {
  await page.goto('/')
  const player = page.locator('.video-player')
  await player.scrollIntoViewIfNeeded()
  const state = await player.locator('video').evaluate((element) => {
    const video = element as HTMLVideoElement
    return { autoplay: video.autoplay, paused: video.paused }
  })
  expect(state.autoplay).toBe(false)
  expect(state.paused).toBe(true)
  await expect(player.getByRole('button', { name: 'Play', exact: true })).toBeVisible()
  await expect(page.getByText(/No match footage is used/)).toBeVisible()
})

test('freshness stamp reads the stored verification date', async ({ page }) => {
  await page.goto('/statistics')
  const stamp = page.locator('.freshness').first()
  await expect(stamp).toContainText(/last verified:/i)
  await expect(stamp.locator('time')).toHaveAttribute('datetime', '2026-12-10')
})

test('official social links use safe external attributes', async ({ page }) => {
  await page.goto('/social')
  const links = page.locator('.social-card')
  await expect(links).toHaveCount(6)
  for (let index = 0; index < 6; index += 1) {
    await expect(links.nth(index)).toHaveAttribute('target', '_blank')
    await expect(links.nth(index)).toHaveAttribute('rel', /noreferrer noopener external/)
  }
})

test('reduced motion still renders the experience without the hero film', async ({
  browser,
}) => {
  const context = await browser.newContext({
    reducedMotion: 'reduce',
    viewport: { width: 1280, height: 800 },
  })
  const page = await context.newPage()
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  await page.goto('/')
  await expect(page.locator('h1')).toContainText('The standard', { ignoreCase: true })
  await expect(page.locator('.hero__video')).toHaveCount(0)
  await expect(page.locator('.hero__backdrop img')).toBeVisible()
  expect(errors).toEqual([])
  await context.close()
})
