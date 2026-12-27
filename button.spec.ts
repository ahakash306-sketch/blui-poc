import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test('blui dimensions and interaction colors match the foundation examples', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' })
  await page.goto('/')
  const buttons = page.getByRole('button', { name: 'Add' })
  for (const [width, heights, radii] of [
    [1440, [32, 40, 48], [6, 8, 12]],
    [1280, [32, 40, 48], [6, 8, 12]],
    [768, [40, 44, 48], [8, 10, 16]],
    [360, [44, 48, 48], [8, 12, 20]]
  ] as const) {
    await page.setViewportSize({ width, height: 900 })
    for (const i of [0, 1, 2]) {
      await expect(buttons.nth(i)).toHaveCSS('height', heights[i] + 'px')
      await expect(buttons.nth(i)).toHaveCSS('border-radius', radii[i] + 'px')
    }
  }
  const primary = buttons.nth(1)
  await expect(primary).toHaveCSS('font-family', /Figtree/)
  await expect(primary).toHaveCSS('font-weight', '600')
  await expect(primary).toHaveCSS('background-color', 'rgb(35, 72, 217)')
  await primary.hover()
  await expect(primary).toHaveCSS('background-color', 'rgb(29, 56, 173)')
  await page.mouse.down()
  await expect(primary).toHaveCSS('background-color', 'rgb(25, 47, 137)')
  await page.mouse.up()
  await page.getByRole('button', { name: 'Dark mode' }).click()
  await expect(primary).toHaveCSS('background-color', 'rgb(153, 178, 255)')
  for (const index of [9, 12]) {
    await expect(buttons.nth(index)).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)')
  }
})

test('keyboard activation and unavailable states', async ({ page }) => {
  await page.goto('/')
  const buttons = page.getByRole('button', { name: 'Add' })
  const status = page.getByRole('status')
  await page.getByLabel('State').focus()
  await page.keyboard.press('Tab')
  await expect(buttons.first()).toBeFocused()
  await expect(buttons.first()).toHaveCSS('outline-style', 'solid')
  await page.keyboard.press('Enter')
  await expect(status).toHaveText('Add · primary · sm')
  await page.keyboard.press('Tab')
  await page.keyboard.press('Space')
  await expect(status).toHaveText('Add · primary · md')
  await page.getByLabel('State').selectOption('Disabled')
  await expect(buttons.first()).toBeDisabled()
  await page.getByLabel('State').selectOption('Loading')
  await expect(buttons.first()).toHaveAttribute('data-pending', 'true')
  await expect(buttons.first()).toHaveAttribute('aria-disabled', 'true')
  await buttons.first().focus()
  await page.keyboard.press('Enter')
  await page.getByLabel('State').selectOption('Ready')
  await expect(status).toHaveText('Add · primary · md')
})

test('mobile icon labels, themes and reduced motion', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 })
  await page.emulateMedia({ reducedMotion: 'reduce', colorScheme: 'light' })
  await page.goto('/')
  await page.getByLabel('Content').selectOption('Icon only')
  await expect(page.getByRole('button', { name: 'Delete' })).toHaveCount(6)
  await expect(page.getByRole('button', { name: 'Add' }).first()).toHaveCSS('height', '44px')
  await page.getByRole('button', { name: 'Dark mode' }).click()
  await expect(page.locator('main')).toHaveClass('dark')
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
  expect((await new AxeBuilder({ page }).analyze()).violations.map(v => v.id)).toEqual([])
  await page.getByLabel('State').selectOption('Loading')
  await expect(page.locator('.loading').first()).toHaveCSS('animation-name', 'none')
})
