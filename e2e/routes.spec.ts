import { expect, test } from '@playwright/test'

const routes = [
  { path: '/', text: 'The standard' },
  { path: '/portugal', text: 'Portugal National Team' },
  { path: '/sporting-cp', text: 'Sporting Clube de Portugal' },
  { path: '/manchester-united', text: 'Manchester United' },
  { path: '/real-madrid', text: 'Real Madrid CF' },
  { path: '/juventus', text: 'Juventus FC' },
  { path: '/al-nassr', text: 'Al Nassr FC' },
  { path: '/trophy-room', text: 'Trophy room' },
  { path: '/statistics', text: 'career dashboard' },
  { path: '/timeline', text: 'career timeline' },
  { path: '/social', text: 'Official channels' },
  { path: '/sources', text: 'Sources & credits' },
]

for (const route of routes) {
  test(`direct route loads: ${route.path}`, async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', (error) => errors.push(error.message))
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text())
    })

    await page.goto(route.path)
    await expect(page.locator('h1')).toContainText(route.text, { ignoreCase: true })
    expect(errors).toEqual([])
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    )
    expect(overflow).toBeLessThanOrEqual(0)
  })
}

test('mobile navigation opens, navigates and closes', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Open navigation' }).click()
  await expect(page.getByRole('dialog', { name: 'Site navigation' })).toBeVisible()
  await page.getByRole('link', { name: /Portugal National Team|Portugal/ }).first().click()
  await expect(page).toHaveURL('/portugal')
  await expect(page.getByRole('dialog', { name: 'Site navigation' })).toBeHidden()
})

test('Manchester United eras remain distinct', async ({ page }) => {
  await page.goto('/manchester-united')
  await expect(page.getByRole('tab', { name: /First era/ })).toBeVisible()
  await page.getByRole('tab', { name: /Second era/ }).click()
  await expect(page.getByRole('tabpanel')).toContainText('2021—2022')
  await expect(page.getByRole('tabpanel')).toContainText('54')
})

test('trophy room filters individual awards', async ({ page }) => {
  await page.goto('/trophy-room')
  await expect(page.locator('.trophy-card')).toHaveCount(34)
  await page.getByRole('button', { name: 'Individual awards' }).click()
  await expect(page.locator('.trophy-card')).toHaveCount(14)
  await expect(page.locator('.trophy-card').first()).toContainText('Ballon d’Or')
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

test('reduced motion still renders the experience', async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 1280, height: 800 } })
  const page = await context.newPage()
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  await page.goto('/')
  await expect(page.locator('h1')).toContainText('The standard', { ignoreCase: true })
  expect(errors).toEqual([])
  await context.close()
})
