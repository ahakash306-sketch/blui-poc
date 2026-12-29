import { expect, test } from '@playwright/test'

const sizes = [
  { width: 1440, container: 1440, padding: 64, gap: 64, form: 440, calendar: 368 },
  { width: 1280, container: 1200, padding: 48, gap: 56, form: 440, calendar: 368 },
  { width: 768, container: 768, padding: 32, gap: 40, form: 440, calendar: 368 },
  { width: 360, container: 360, padding: 16, gap: 32, form: 328, calendar: 328 },
  { width: 320, container: 320, padding: 16, gap: 32, form: 288, calendar: 312 }
]

for (const colorScheme of ['light', 'dark'] as const) {
  test('Container and Stack match the layout examples in ' + colorScheme, async ({ page }) => {
    await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' })
    await page.goto('/#layout')
    const stack = page.locator('.layout-demo')
    const container = page.locator('.blui-container')
    for (const direction of ['vertical', 'horizontal']) {
      await page.getByRole('combobox', { name: 'Direction' }).selectOption(direction)
      for (const size of sizes) {
        await page.setViewportSize({ width: size.width, height: 900 })
        await expect(container).toHaveCSS('padding-left', size.padding + 'px')
        await expect(container).toHaveCSS('width', size.container + 'px')
        await expect(stack).toHaveCSS('gap', size.gap + 'px')
        const form = (await stack.locator('.signup').boundingBox())!
        const calendar = (await stack.locator('.blui-calendar').boundingBox())!
        expect(form.width).toBe(size.form)
        expect(calendar.width).toBe(size.calendar)
        const beside = direction === 'horizontal' && size.width >= 1280
        if (beside) {
          expect(calendar.x - form.x - form.width).toBe(size.gap)
          expect(form.x + calendar.x + calendar.width).toBe(size.width)
        } else {
          expect(calendar.y - form.y - form.height).toBeCloseTo(size.gap)
          expect(form.x * 2 + form.width).toBe(size.width)
          expect(calendar.x * 2 + calendar.width).toBe(size.width)
        }
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(size.width)
      }
    }
    await page.getByRole('combobox', { name: 'Gap', exact: true }).selectOption('form')
    await expect(stack).toHaveCSS('gap', '16px')
    await page.getByRole('button', { name: 'Create account' }).click()
    await expect(page.getByLabel('Full name')).toBeFocused()
    await page.locator('.calendar__nav-button').last().press('Enter')
    await expect(page.getByRole('grid')).toHaveAccessibleName(/February 2025/)
    await page.getByRole('button', { name: /^Time,/ }).click()
    await expect(page.getByRole('group', { name: 'Choose time' })).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(page.getByRole('button', { name: /^Time,/ })).toBeFocused()
  })
}
