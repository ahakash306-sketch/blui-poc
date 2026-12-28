import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test('accordion supports keyboard input, exclusive and multiple expansion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/#accordion')
  const first = page.getByRole('button', { name: 'How do I place an order?' })
  const second = page.getByRole('button', { name: 'Can I change my order?' })
  await expect(second).toHaveAttribute('aria-expanded', 'true')
  await first.press('Space')
  await expect(first).toHaveAttribute('aria-expanded', 'true')
  await expect(second).toHaveAttribute('aria-expanded', 'false')
  await expect(first).toBeFocused()
  await page.getByRole('switch').press('Space')
  await first.press('Enter')
  await expect(second).toHaveAttribute('aria-expanded', 'true')
  await expect(first).toHaveAttribute('aria-expanded', 'true')
  await expect(page.getByRole('button', { name: 'How do I change my email?' })).toBeDisabled()
  await expect(page.locator('.accordion__indicator').first()).toHaveCSS('transition-duration', '0s')
})

test('alert actions and dialog focus return', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' })
  await page.goto('/#alerts')
  await page.getByRole('button', { name: 'Dismiss Changes saved' }).press('Enter')
  await expect(page.getByText('Changes saved')).toHaveCount(0)
  await page.getByRole('button', { name: 'Restore alert' }).press('Enter')
  await expect(page.getByText('Changes saved')).toBeVisible()
  await page.getByRole('button', { name: 'Retry' }).press('Enter')
  await expect(page.getByText('Upload failed · Retry selected')).toBeVisible()
  const trigger = page.getByRole('button', { name: 'Open confirmation' })
  await trigger.press('Enter')
  const dialog = page.getByRole('alertdialog', { name: 'Delete this draft?' })
  await expect(dialog).toBeVisible()
  await expect(dialog.getByRole('heading')).toHaveCSS('color', 'rgb(245, 245, 245)')
  await expect(dialog).toHaveCSS('width', '360px')
  await expect(dialog.getByRole('button', { name: 'Cancel' })).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(trigger).toBeFocused()
  await trigger.press('Enter')
  await dialog.getByRole('button', { name: 'Delete draft' }).press('Enter')
  await expect(page.getByText('Draft deleted in the demo.')).toBeVisible()
  await expect(trigger).toBeFocused()
})

test('avatars use the six sizes and fall back on missing images', async ({ page }) => {
  await page.goto('/#avatars')
  await expect(page.locator('.blui-avatar img')).toHaveCount(6)
  const images = page.locator('.blui-avatar')
  for (const [i, size] of [24, 32, 40, 48, 64, 96].entries()) {
    await expect(images.nth(i)).toHaveCSS('width', size + 'px')
    await expect(images.nth(i)).toHaveCSS('height', size + 'px')
  }
  await expect(page.getByRole('img', { name: 'Riya Shah' })).toHaveText('RS')
  await page.getByRole('switch').press('Space')
  await expect(images.first()).toHaveText('AM')
  await expect(page.locator('.blui-avatar img')).toHaveCount(0)
})

test('responsive components fit all four widths and both themes', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  for (const theme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme: theme })
    for (const component of ['accordion', 'alerts', 'avatars']) {
      await page.goto('/#' + component)
      await page.reload()
      await expect(page.locator('.example-stack')).toBeVisible()
      for (const width of [1440, 1280, 768, 360]) {
        await page.setViewportSize({ width, height: 900 })
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
        if (component === 'alerts') {
          await expect(page.locator('.blui-alert').first()).toHaveCSS('border-radius', width >= 1024 ? '12px' : '16px')
        }
      }
      const result = await new AxeBuilder({ page }).analyze()
      expect(result.violations.map(v => [v.id, v.nodes.map(n => n.target)])).toEqual([])
    }
  }
})
