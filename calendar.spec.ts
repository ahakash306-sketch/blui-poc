import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test('calendar aligns with the Figma grid in both themes', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce', colorScheme: 'light' })
  await page.goto('/#calendar')
  const calendar = page.locator('.blui-calendar')
  const grid = calendar.getByRole('grid')
  for (const theme of ['light', 'dark']) {
    if (theme === 'dark') await page.getByRole('button', { name: 'Dark mode' }).click()
    for (const [width, padding, radius, height] of [[1440, 24, 12, 408], [1280, 24, 12, 408], [768, 20, 16, 400], [360, 16, 16, 392], [320, 16, 16, 392]]) {
      await page.setViewportSize({ width, height: 900 })
      await expect(calendar).toHaveCSS('padding-left', padding + 'px')
      await expect(calendar).toHaveCSS('border-radius', radius + 'px')
      await expect(calendar).toHaveCSS('height', height + 'px')
      await expect(grid).toHaveCSS('width', '308px')
      await expect(grid.locator('.calendar__cell').first()).toHaveCSS('width', '44px')
      await expect(grid.locator('.calendar__cell').first()).toHaveCSS('height', '44px')
      await expect(grid.locator('.calendar__cell').first()).toHaveCSS('transition-duration', '0s')
      const panel = (await calendar.boundingBox())!
      const dates = (await grid.boundingBox())!
      expect(Math.abs(panel.x + panel.width / 2 - dates.x - dates.width / 2)).toBeLessThan(1)
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
    }
    const audit = await new AxeBuilder({ page }).include('.blui-calendar').analyze()
    expect(audit.violations).toEqual([])
  }
})

test('calendar selects dates by keyboard and skips unavailable days', async ({ page }) => {
  await page.goto('/#calendar')
  const selected = page.locator('.calendar__cell[data-selected]')
  await expect(selected).toContainText('16')
  await expect(selected.locator('.calendar__cell-indicator')).toBeVisible()
  await expect(page.locator('.calendar__cell[data-unavailable]')).toContainText('18')
  await selected.press('ArrowRight')
  await page.keyboard.press('Enter')
  await expect(selected).toContainText('17')
  await page.locator('.calendar__cell[data-unavailable]').press('Enter')
  await expect(selected).toContainText('17')
  await page.getByRole('button', { name: 'Next', exact: true }).first().click()
  await expect(page.getByRole('grid')).toHaveAccessibleName(/February 2025/)
  await page.getByRole('button', { name: 'Previous', exact: true }).click()
  await expect(selected).toContainText('17')

})

test('month and year picker handles leap years and restores focus', async ({ page }) => {
  await page.clock.setFixedTime(new Date(2025, 0, 22, 12))
  await page.goto('/#calendar')
  const heading = page.locator('.calendar__header button[aria-expanded]')
  await heading.press('Enter')
  await expect(heading).toHaveAttribute('aria-expanded', 'true')
  const month = page.getByRole('combobox', { name: 'Month', exact: true })
  const year = page.getByRole('combobox', { name: 'Year', exact: true })
  for (const width of [320, 360, 768, 1280, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    const a = (await month.boundingBox())!
    const b = (await year.boundingBox())!
    expect(a.width).toBe(b.width)
    expect(a.x).toBe(b.x)
    expect(a.height).toBe(44)
    expect(b.height).toBe(44)
  }
  await month.selectOption('2')
  await year.selectOption('2024')
  await page.getByRole('button', { name: 'Show dates' }).press('Enter')
  await expect(heading).toBeFocused()
  await expect(heading).toHaveText('February 2024')
  await expect(page.locator('.calendar__cell:not([data-outside-month])')).toHaveCount(29)
  await heading.press('Enter')
  await expect(heading).toHaveAttribute('aria-expanded', 'true')
  await month.selectOption('3')
  await page.keyboard.press('Escape')
  await expect(heading).toHaveText('February 2024')
  await page.getByRole('button', { name: 'Today', exact: true }).click()
  await expect(page.locator('.calendar__cell[data-selected]')).toHaveText('22')
})

test('time picker follows the theme and commits only on Apply', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 })
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' })
  await page.goto('/#calendar')
  const time = page.getByRole('button', { name: /^Time,/ })
  const dialog = page.getByRole('group', { name: 'Choose time' })
  await time.press('Enter')
  await expect(dialog).toBeVisible()
  await expect(page.locator('.calendar__header')).not.toContainText('Today')
  await expect(page.locator('.calendar-time').getByRole('button', { name: 'Today' })).toBeVisible()
  await expect(page.locator('.time-panel')).toHaveCSS('background-color', 'rgb(255, 255, 255)')
  await expect(dialog.getByRole('listbox')).toHaveCount(4)
  for (const selected of await dialog.getByRole('option', { selected: true }).all()) {
    await expect(selected).toBeInViewport()
  }
  await dialog.getByRole('option', { name: 'PM', exact: true }).click()
  await page.keyboard.press('Escape')
  await expect(time).toBeFocused()
  await expect(time).toHaveText('10:01:29 AM')
  await page.getByRole('button', { name: 'Dark mode' }).click()
  await time.click()
  await expect(page.locator('.time-panel')).toHaveCSS('background-color', 'rgb(28, 28, 28)')
  await dialog.getByRole('option', { name: 'PM', exact: true }).click()
  await dialog.getByRole('button', { name: 'Apply' }).press('Enter')
  await expect(time).toHaveText('10:01:29 PM')
  await expect(time).toBeFocused()
})
