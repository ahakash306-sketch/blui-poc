import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test('parent checkbox reflects partial selection and toggles both topics', async ({ page }) => {
  await page.goto('/#choices')
  const all = page.getByRole('checkbox', { name: 'All topics' })
  await expect(all).toBeChecked({ indeterminate: true })
  await all.press('Space')
  await expect(page.getByRole('checkbox', { name: 'Tips and tutorials' })).toBeChecked()
  await expect(all).toBeChecked()
  await all.press('Space')
  await expect(page.getByRole('checkbox', { name: 'Product updates' })).not.toBeChecked()
  await expect(all).not.toBeChecked()
})

test('radio navigation skips disabled options and switch toggles with Space', async ({ page }) => {
  await page.goto('/#choices')
  const group = page.getByRole('radiogroup', { name: 'Delivery method' })
  const email = group.getByRole('radio', { name: 'Email' })
  const sms = group.getByRole('radio', { name: 'Text message' })
  await email.press('ArrowDown')
  await expect(sms).toBeChecked()
  await expect(email).not.toBeChecked()
  await sms.press('ArrowDown')
  await expect(email).toBeChecked()
  await expect(group.getByRole('radio', { name: 'Push notification' })).toBeDisabled()
  await page.keyboard.press('Tab')
  const alerts = page.getByRole('switch', { name: 'Email alerts' })
  await expect(alerts).toBeFocused()
  const track = page.locator('.track').first()
  await expect(track).toHaveCSS('outline-width', '2px')
  const bounds = await track.evaluate(node => {
    const mark = node.getBoundingClientRect()
    const row = node.closest('.choice')!.getBoundingClientRect()
    return [mark.left - row.left, row.right - mark.right]
  })
  expect(Math.min(...bounds)).toBeGreaterThanOrEqual(4)
  await alerts.press('Space')
  await expect(alerts).toBeChecked()
  await expect(page.getByRole('switch', { name: 'SMS alerts' })).toBeDisabled()
})

test('mobile targets, both themes and reduced motion', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 900 })
  await page.emulateMedia({ reducedMotion: 'reduce', colorScheme: 'light' })
  await page.goto('/#choices')
  await expect(page.locator('.thumb').first()).toHaveCSS('transition-duration', '0s')
  for (const choice of await page.locator('.choice').all()) {
    expect((await choice.boundingBox())?.height).toBeGreaterThanOrEqual(44)
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
  for (const mode of ['Dark mode', 'Light mode']) {
    expect((await new AxeBuilder({ page }).analyze()).violations.map(v => [v.id, v.nodes.map(n => n.target)])).toEqual([])
    await page.getByRole('button', { name: mode }).click()
  }
})

test('group errors clear after selection and switch sizes adapt', async ({ page }) => {
  await page.goto('/#choices')
  const interests = page.getByRole('group', { name: 'Interests' })
  await expect(interests).toHaveAccessibleDescription('Choose at least one interest.')
  await interests.getByText('Travel', { exact: true }).click()
  await expect(interests).toHaveAccessibleDescription('Select all that apply.')
  const schedule = page.getByRole('radiogroup', { name: 'Digest frequency' })
  await expect(schedule.getByText('Choose a delivery schedule.')).toBeVisible()
  await schedule.getByText('Weekly', { exact: true }).click()
  await expect(schedule.getByText('Choose one schedule.')).toBeVisible()
  for (const [width, sizes] of [[1280, [18, 22, 26]], [360, [20, 24, 28]]] as const) {
    await page.setViewportSize({ width, height: 900 })
    for (const [index, size] of sizes.entries()) {
      await expect(page.locator('.switch-examples .track').nth(index)).toHaveCSS('height', size + 'px')
    }
  }
})
