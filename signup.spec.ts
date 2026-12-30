import { test, expect } from '@playwright/test'

for (const width of [360, 1440]) {
  test('sign-up validation and recovery at ' + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 })
    await page.emulateMedia({ colorScheme: width === 360 ? 'dark' : 'light', reducedMotion: 'reduce' })
    await page.goto('/#signup')
    const name = page.getByLabel('Full name')
    const submit = page.getByRole('button', { name: 'Create account' })
    await submit.click()
    await expect(name).toBeFocused()
    await expect(page.getByText('At least 8 characters')).toBeVisible()
    await name.fill('Example Person')
    await page.keyboard.press('Tab')
    const email = page.getByLabel('Email address')
    await expect(email).toBeFocused()
    await email.fill('a@example.org')
    await page.getByLabel('Create password').fill('Example1!')
    await page.getByRole('radio', { name: 'Email' }).press('ArrowDown')
    await expect(page.getByText('Enter a phone number for text messages.')).toBeVisible()
    await page.getByRole('radio', { name: 'Text message' }).press('ArrowUp')
    await page.getByRole('checkbox', { name: 'I agree to the terms' }).press('Space')
    await page.getByRole('checkbox', { name: 'Simulate a failed submission' }).press('Space')
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
    await submit.click()
    await expect(name).toBeDisabled()
    await expect(page.getByText(/Your entries are saved/)).toBeVisible()
    await expect(email).toHaveValue('a@example.org')
    await submit.click()
    await expect(page.getByRole('heading', { name: 'Account created in the demo' })).toBeFocused()
    await page.getByRole('button', { name: 'Start again' }).click()
    await expect(email).toHaveValue('')
  })
}

test('form and shared controls follow blui responsive foundations', async ({ page }) => {
  await page.goto('/#signup')
  for (const [width, gap, heading, line, radius, choice] of [
    [1440, 24, 28, 36, 8, 44],
    [1280, 24, 26, 34, 8, 44],
    [768, 20, 24, 32, 10, 44],
    [360, 16, 22, 28, 12, 48]
  ]) {
    await page.setViewportSize({ width, height: 900 })
    await expect(page.locator('fieldset')).toHaveCSS('row-gap', gap + 'px')
    await expect(page.locator('h2')).toHaveCSS('font-size', heading + 'px')
    await expect(page.locator('h2')).toHaveCSS('line-height', line + 'px')
    await expect(page.locator('.blui-select')).toHaveCSS('border-radius', radius + 'px')
    await expect(page.locator('.choice').first()).toHaveCSS('min-height', choice + 'px')
    await expect(page.locator('.blui-select svg')).toHaveCSS('stroke-width', '1.5px')
    await expect(page.locator('.track .thumb')).toHaveCSS('transition-duration', '0.167s')
  }
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(page.locator('.track .thumb')).toHaveCSS('transition-duration', '0s')
})
