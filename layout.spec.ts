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

for (const colorScheme of ['light', 'dark'] as const) {
  test('Box, Flex, Grid and Grid Item with sign-up and Calendar in ' + colorScheme, async ({ page }) => {
    await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' })
    await page.goto('/#grid')
    const box = page.locator('.blui-box')
    const grid = box.locator('.blui-grid')
    const calendar = box.locator('.blui-calendar')
    const layout = page.getByRole('combobox', { name: 'Layout' })
    for (const mode of ['Grid', 'Flex']) {
      await layout.selectOption(mode)
      for (const size of sizes) {
        await page.setViewportSize({ width: size.width, height: 900 })
        const wide = size.width >= 1024
        const columns = wide ? 12 : size.width >= 768 ? 8 : 4
        const gutter = size.width === 1440 ? 32 : size.width >= 768 ? 24 : 16
        const gap = mode === 'Grid' ? gutter : size.gap
        const form = (await box.locator('.signup').boundingBox())!
        const dates = (await calendar.boundingBox())!
        const contentWidth = size.container - 2 * size.padding
        expect(form.width).toBe(size.form)
        expect(dates.width).toBe(size.calendar)
        if (mode === 'Grid') {
          await expect(grid).toHaveCSS('gap', gutter + 'px')
          const tracks = await grid.evaluate(n => getComputedStyle(n).gridTemplateColumns.split(' '))
          expect(tracks).toHaveLength(columns)
          const item = (await grid.locator('.blui-grid-item').first().boundingBox())!
          expect(item.width).toBe(wide ? (contentWidth - gutter) / 2 : contentWidth)
          expect(form.x + form.width / 2).toBeCloseTo(item.x + item.width / 2)
        }
        if (wide) {
          expect(dates.y).toBeCloseTo(form.y)
          expect(dates.x - form.x - form.width).toBe(mode === 'Grid' ? (contentWidth + gutter - 808) / 2 : gap)
        } else {
          expect(dates.y - form.y - form.height).toBeCloseTo(gap)
          expect(form.x * 2 + form.width).toBe(size.width)
          expect(dates.x * 2 + dates.width).toBe(size.width)
        }
        await expect(calendar.locator('.calendar__cell').first()).toHaveCSS('width', '44px')
        await expect(calendar.locator('.calendar__cell').first()).toHaveCSS('transition-duration', '0s')
        await page.getByRole('button', { name: 'Create account' }).click()
        await expect(page.getByLabel('Full name')).toBeFocused()
        await calendar.locator('.calendar__nav-button').last().press('Enter')
        await expect(calendar.getByRole('grid')).toHaveAccessibleName(/February 2025/)
        await calendar.locator('.calendar__nav-button').first().press('Enter')
        await expect(calendar.getByRole('grid')).toHaveAccessibleName(/January 2025/)
        const time = calendar.getByRole('button', { name: /^Time,/ })
        await time.press('Enter')
        await expect(calendar.getByRole('group', { name: 'Choose time' })).toBeVisible()
        await page.keyboard.press('Escape')
        await expect(time).toBeFocused()
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(size.width)
      }
    }
    await page.setViewportSize({ width: 1440, height: 900 })
    await layout.selectOption('Grid')
    await page.getByRole('combobox', { name: 'Span' }).selectOption('full')
    await expect(grid.locator('.blui-grid-item').first()).toHaveCSS('width', '1312px')
    await page.getByRole('combobox', { name: 'Box' }).selectOption('surface')
    await expect(box).toHaveCSS('padding-top', '24px')
    await expect(box).toHaveCSS('border-radius', '12px')
    await expect(box).toHaveCSS('background-color', colorScheme === 'dark' ? 'rgb(28, 28, 28)' : 'rgb(255, 255, 255)')
    await page.setViewportSize({ width: 320, height: 900 })
    await expect(calendar.locator('.calendar__cell').first()).toHaveCSS('width', '44px')
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
  })
}

for (const colorScheme of ['light', 'dark'] as const) {
  test('Divider and Spacer preserve layout and keyboard order in ' + colorScheme, async ({ page }) => {
    await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' })
    await page.goto('/#spacing')
    const demo = page.locator('.layout-demo')
    const row = demo.locator('.layout-shortcuts')
    const rule = demo.getByRole('separator')
    const vertical = row.locator('.blui-divider')
    const spacing = page.getByRole('combobox', { name: 'Space below divider' })
    const profile = row.getByRole('button', { name: 'Profile' })
    const schedule = row.getByRole('button', { name: 'Schedule' })
    const form = demo.locator('.signup')
    const calendar = demo.locator('.blui-calendar')
    await expect(rule).toHaveCount(1)
    await expect(vertical).not.toHaveAttribute('role', 'separator')
    await expect(demo.locator('.blui-spacer[aria-hidden=true]')).toHaveCount(3)
    for (const size of sizes) {
      await page.setViewportSize({ width: size.width, height: 900 })
      const formGap = size.width >= 1024 ? 24 : size.width >= 768 ? 20 : 16
      const groupGap = size.width >= 1440 ? 32 : size.width >= 768 ? 24 : 16
      await expect(rule).toHaveCSS('height', '1px')
      await expect(rule).toHaveCSS('width', size.container - 2 * size.padding + 'px')
      await expect(vertical).toHaveCSS('width', '1px')
      const color = colorScheme === 'light' ? 'rgb(229, 229, 229)' : 'rgb(64, 64, 64)'
      await expect(rule).toHaveCSS('background-color', color)
      await expect(vertical).toHaveCSS('background-color', color)
      const left = (await profile.boundingBox())!
      const right = (await schedule.boundingBox())!
      const line = (await vertical.boundingBox())!
      expect(line.x - left.x - left.width).toBeCloseTo(formGap)
      expect(right.x - line.x - line.width).toBeCloseTo(formGap)
      expect(line.height).toBeGreaterThanOrEqual(44)
      for (const [gap, value] of [['form', formGap], ['section', size.gap], ['group', groupGap]] as const) {
        await spacing.selectOption(gap)
        const divider = (await rule.boundingBox())!
        const signup = (await form.boundingBox())!
        const dates = (await calendar.boundingBox())!
        expect(signup.y - divider.y - divider.height).toBeCloseTo(value)
        expect(signup.width).toBe(size.form)
        expect(dates.width).toBe(size.calendar)
        if (size.width >= 1024) expect(dates.y).toBeCloseTo(signup.y)
        else expect(dates.y - signup.y - signup.height).toBeCloseTo(groupGap)
      }
      await profile.press('Tab')
      await expect(schedule).toBeFocused()
      await schedule.press('Enter')
      await expect(calendar.locator('.calendar__header button[aria-expanded]')).toBeFocused()
      await profile.press('Enter')
      await expect(page.getByLabel('Full name')).toBeFocused()
      await expect(calendar.locator('.calendar__cell').first()).toHaveCSS('width', '44px')
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(size.width)
    }
  })
}

for (const colorScheme of ['light', 'dark'] as const) {
  test('Scroll Area keeps both axes accessible in ' + colorScheme, async ({ page }) => {
    await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' })
    await page.goto('/#scroll')
    const rail = page.getByRole('region', { name: 'Section shortcuts' })
    const panel = page.getByRole('region', { name: 'Sign-up form and Calendar' })
    const first = rail.getByRole('button', { name: 'Profile' })
    const last = rail.getByRole('button', { name: 'Schedule' })
    const form = panel.locator('.signup')
    const calendar = panel.locator('.blui-calendar')
    const month = calendar.locator('.calendar__header button[aria-expanded]')
    const name = panel.getByLabel('Full name')
    for (const size of sizes) {
      await page.setViewportSize({ width: size.width, height: 900 })
      await expect(rail).toHaveAttribute('tabindex', '0')
      await expect(panel).toHaveAttribute('tabindex', '0')
      await expect(panel).toHaveCSS('scroll-behavior', 'auto')
      await rail.press('Home')
      await panel.press('Home')
      const dimensions = await panel.evaluate(el => ({
        width: el.clientWidth, content: el.scrollWidth, height: el.clientHeight, total: el.scrollHeight
      }))
      expect(dimensions.width).toBe(dimensions.content)
      expect(dimensions.height).toBe(480)
      expect(dimensions.total).toBeGreaterThan(dimensions.height)
      const a = (await form.boundingBox())!
      const b = (await calendar.boundingBox())!
      if (size.width >= 1024) {
        expect(a.y).toBeCloseTo(b.y)
        expect(a.x + a.width).toBeLessThan(b.x)
      } else {
        expect(a.x + a.width / 2).toBeCloseTo(b.x + b.width / 2)
        expect(b.y).toBeGreaterThan(a.y + a.height)
      }
      await expect(calendar.locator('.calendar__cell').first()).toHaveCSS('width', '44px')
      await rail.press('ArrowRight')
      await expect.poll(() => rail.evaluate(n => n.scrollLeft)).toBeGreaterThan(0)
      await rail.press('End')
      await expect.poll(() => rail.evaluate(n => n.scrollWidth - n.clientWidth - n.scrollLeft)).toBeCloseTo(0)
      await expect(last).toBeInViewport({ ratio: 1 })
      await last.press('Tab')
      await expect(panel).toBeFocused()
      await expect(panel).toHaveCSS('outline-style', 'solid')
      await panel.press('ArrowDown')
      await expect.poll(() => panel.evaluate(n => n.scrollTop)).toBeGreaterThan(0)
      await panel.press('End')
      await expect.poll(() => panel.evaluate(n => n.scrollHeight - n.clientHeight - n.scrollTop)).toBeCloseTo(0)
      await panel.press('Home')
      await expect.poll(() => panel.evaluate(n => n.scrollTop)).toBe(0)
      await panel.hover({ position: { x: 40, y: 100 } })
      await page.mouse.wheel(0, 180)
      await expect.poll(() => panel.evaluate(n => n.scrollTop)).toBeGreaterThan(0)
      await last.press('Enter')
      await expect(month).toBeFocused()
      await expect(month).toBeInViewport({ ratio: 1 })
      await first.press('Enter')
      await expect(name).toBeFocused()
      await expect(name).toBeInViewport({ ratio: 1 })
      await name.fill('Alex')
      await name.press('Home')
      expect(await name.evaluate(n => (n as HTMLInputElement).selectionStart)).toBe(0)
      await name.fill('')
      await rail.press('Home')
      await expect.poll(() => rail.evaluate(n => n.scrollLeft)).toBe(0)
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(size.width)
    }
  })
}

test.describe('Scroll Area on a touch screen', () => {
  test.use({ hasTouch: true, viewport: { width: 360, height: 800 } })
  test('touch shortcuts reveal the destination and keep the form usable', async ({ page }) => {
    await page.goto('/#scroll')
    const rail = page.getByRole('region', { name: 'Section shortcuts' })
    const panel = page.getByRole('region', { name: 'Sign-up form and Calendar' })
    await rail.getByRole('button', { name: 'Schedule' }).tap()
    await expect(panel.locator('.calendar__header button[aria-expanded]')).toBeInViewport({ ratio: 1 })
    await rail.getByRole('button', { name: 'Profile' }).tap()
    await expect(panel.getByLabel('Full name')).toBeInViewport({ ratio: 1 })
  })
})

for (const colorScheme of ['light', 'dark'] as const) {
  test('Panel Group resizes without losing content in ' + colorScheme, async ({ page }) => {
    await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' })
    await page.goto('/#panels')
    const group = page.locator('.blui-panel-group')
    const handle = group.getByRole('separator', { name: 'Profile' })
    const first = group.getByRole('region', { name: 'Profile' })
    const second = group.getByRole('region', { name: 'Schedule' })
    const calendar = second.locator('.blui-calendar')
    const input = first.getByLabel('Full name')
    await input.fill('Alex')
    for (const size of sizes) {
      await page.setViewportSize({ width: size.width, height: 900 })
      const wide = size.width >= 1024
      const target = size.width < 768 ? 48 : 44
      await expect(handle).toHaveAttribute('aria-orientation', wide ? 'vertical' : 'horizontal')
      await expect(handle).toHaveAttribute('aria-controls', 'profile-panel')
      await expect(handle).toHaveCSS('width', target + 'px')
      await expect(handle).toHaveCSS('height', target + 'px')
      await expect(handle).toHaveAttribute('aria-valuenow', '50')
      await handle.press(wide ? 'ArrowRight' : 'ArrowDown')
      await expect(handle).toHaveAttribute('aria-valuenow', '55')
      await expect(handle).toHaveCSS('outline-style', 'solid')
      await handle.press(wide ? 'ArrowLeft' : 'ArrowUp')
      await expect(handle).toHaveAttribute('aria-valuenow', '50')
      for (const [key, bound] of [['Home', 'aria-valuemin'], ['End', 'aria-valuemax']] as const) {
        await handle.press(key)
        const value = Number(await handle.getAttribute(bound))
        await expect(handle).toHaveAttribute('aria-valuenow', String(value))
        const a = (await first.boundingBox())!
        const b = (await second.boundingBox())!
        const total = (await group.boundingBox())!
        const extent = (wide ? total.width : total.height) - target
        expect(wide ? a.width : a.height).toBeCloseTo(extent * value / 100, 0)
        expect(wide ? b.x - a.x - a.width : b.y - a.y - a.height).toBeCloseTo(target, 1)
        expect(wide ? a.y : a.x).toBeCloseTo(wide ? b.y : b.x)
        await expect(calendar.locator('.calendar__cell').first()).toHaveCSS('width', '44px')
        for (const region of [first, second]) {
          expect(await region.evaluate(n => n.scrollWidth - n.clientWidth)).toBe(0)
        }
      }
      await handle.dblclick()
      await expect(handle).toHaveAttribute('aria-valuenow', '50')
      const grip = (await handle.boundingBox())!
      const x = grip.x + grip.width / 2
      const y = grip.y + grip.height / 2
      await page.mouse.move(x, y)
      await page.mouse.down()
      await expect(handle).toHaveAttribute('data-pressed', 'true')
      await page.mouse.move(x + (wide ? 80 : 0), y + (wide ? 0 : 80), { steps: 4 })
      await page.mouse.up()
      await expect(handle).toHaveAttribute('data-pressed', 'false')
      expect(Number(await handle.getAttribute('aria-valuenow'))).toBeGreaterThan(50)
      await handle.dblclick()
      await expect(handle).toHaveAttribute('aria-valuenow', '50')
      await expect.poll(() => second.evaluate(node =>
        node.tabIndex === (node.scrollHeight > node.clientHeight ? 0 : -1)
      )).toBe(true)
      await handle.press('Tab')
      const month = calendar.locator('.calendar__header button[aria-expanded]')
      if (await second.evaluate(node => node === document.activeElement)) {
        await expect(second).toHaveAttribute('tabindex', '0')
        await page.keyboard.press('Tab')
      }
      await expect(month).toBeFocused()
      await expect(input).toHaveValue('Alex')
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(size.width)
    }
    await first.getByRole('button', { name: 'Create account' }).click()
    await expect(first.getByLabel('Email address')).toBeFocused()
    await calendar.locator('.calendar__nav-button').last().press('Enter')
    await expect(calendar.getByRole('grid')).toHaveAccessibleName(/February 2025/)
  })
}

test.describe('Panel Group touch resizing', () => {
  test.use({ hasTouch: true, viewport: { width: 360, height: 900 } })
  test('a vertical swipe resizes the stacked panels', async ({ page }) => {
    await page.goto('/#panels')
    const handle = page.getByRole('separator', { name: 'Profile' })
    await handle.scrollIntoViewIfNeeded()
    const box = (await handle.boundingBox())!
    const x = Math.round(box.x + box.width / 2)
    const y = Math.round(box.y + box.height / 2)
    const session = await page.context().newCDPSession(page)
    await session.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] })
    await session.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x, y: y - 90 }] })
    await session.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
    await expect(handle).toHaveAttribute('aria-valuenow', '40')
    await expect(handle).toHaveAttribute('data-pressed', 'false')
  })
})

for (const colorScheme of ['light', 'dark'] as const) {
  test('Aspect Ratio and Sticky Container stay aligned in ' + colorScheme, async ({ page }) => {
    await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' })
    await page.goto('/#media')
    const media = page.locator('.blui-aspect-ratio')
    const region = page.getByRole('region', { name: 'Sessions' })
    const header = region.locator('.blui-sticky-container')
    const handle = page.getByRole('separator', { name: 'Sessions' })
    for (const { width } of sizes) {
      await page.setViewportSize({ width, height: 900 })
      const wide = width >= 1024
      await expect(handle).toHaveAttribute('aria-orientation', wide ? 'vertical' : 'horizontal')
      await handle.press('Home')
      const start = Number(await handle.getAttribute('aria-valuenow'))
      await handle.press(wide ? 'ArrowRight' : 'ArrowDown')
      await expect.poll(async () => Number(await handle.getAttribute('aria-valuenow'))).toBeGreaterThan(start)
      for (const ratio of ['16:9', '4:3', '1:1']) {
        await page.getByRole('combobox', { name: 'Ratio' }).selectOption(ratio)
        const [x, y] = ratio.split(':').map(Number)
        for (const item of await media.all()) {
          const box = (await item.boundingBox())!
          expect(Math.abs(box.height - box.width * y / x)).toBeLessThan(1)
          expect(box.x).toBeGreaterThanOrEqual(0)
          expect(box.x + box.width).toBeLessThanOrEqual(width + 1)
        }
      }
      await page.getByRole('combobox', { name: 'Fit' }).selectOption('contain')
      await expect(media.first().locator('img')).toHaveCSS('object-fit', 'contain')
      await region.press('End')
      await expect.poll(() => region.evaluate(node => node.scrollTop)).toBeGreaterThan(0)
      expect((await header.boundingBox())!.y).toBeCloseTo((await region.boundingBox())!.y)
      const first = region.getByRole('button', { name: 'Session 1', exact: true })
      await first.focus()
      await expect(first).toBeFocused()
      const sticky = (await header.boundingBox())!
      expect((await first.boundingBox())!.y).toBeGreaterThanOrEqual(sticky.y + sticky.height - 1)
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
    }
  })
}

for (const colorScheme of ['light', 'dark'] as const) {
  test('App Shell and Page Layout compose responsive panels in ' + colorScheme, async ({ page }) => {
    await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' })
    await page.goto('/#shell')
    const shell = page.locator('.blui-app-shell')
    const nav = shell.getByRole('navigation', { name: 'Workspace' })
    const content = shell.locator('.blui-page-layout')
    const grid = content.locator('.blui-grid')
    const region = shell.getByRole('region', { name: 'Sessions' })
    const sticky = region.locator('.blui-sticky-container')
    const handle = shell.getByRole('separator', { name: 'Sessions' })
    const mode = page.getByRole('combobox', { name: 'Page width' })
    for (const { width, padding } of sizes) {
      await page.setViewportSize({ width, height: 900 })
      await mode.selectOption('page')
      const wide = width >= 1024
      await expect(handle).toHaveAttribute('aria-orientation', wide ? 'vertical' : 'horizontal')
      const navigation = (await nav.boundingBox())!
      const body = (await content.boundingBox())!
      const items = (await grid.boundingBox())!
      expect(wide ? navigation.x + navigation.width : navigation.y + navigation.height)
        .toBeCloseTo(wide ? body.x : body.y)
      expect(items.x - body.x).toBeCloseTo(padding)
      expect(body.x + body.width - items.x - items.width).toBeCloseTo(padding)
      await handle.press('Home')
      const initial = Number(await handle.getAttribute('aria-valuenow'))
      await handle.press(wide ? 'ArrowRight' : 'ArrowDown')
      await expect.poll(async () => Number(await handle.getAttribute('aria-valuenow'))).toBeGreaterThan(initial)
      await region.press('End')
      await expect.poll(() => region.evaluate(el => el.scrollTop)).toBeGreaterThan(0)
      expect((await sticky.boundingBox())!.y).toBeCloseTo((await region.boundingBox())!.y)
      const first = region.getByRole('button', { name: 'Session 1', exact: true })
      await first.focus()
      const header = (await sticky.boundingBox())!
      expect((await first.boundingBox())!.y).toBeGreaterThanOrEqual(header.y + header.height - 1)
      await mode.selectOption('reading')
      expect((await grid.boundingBox())!.width).toBeLessThanOrEqual(720)
      await nav.getByRole('button', { name: 'Schedule' }).press('Enter')
      await expect(nav.locator('[aria-current="page"]')).toHaveText('Schedule')
      await expect(content.getByRole('heading', { name: 'Project schedule' })).toBeVisible()
      await nav.getByRole('button', { name: 'Overview' }).press('Enter')
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
    }
  })
}

for (const colorScheme of ['light', 'dark'] as const) {
  test('Page Header and Section Header align inside App Shell in ' + colorScheme, async ({ page }) => {
    await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' })
    await page.goto('/#headers')
    const layout = page.getByRole('region', { name: 'Project overview' })
    const headers = page.locator('.blui-layout-header')
    const edit = page.getByRole('button', { name: 'Edit project' })
    const schedule = page.getByRole('button', { name: 'View schedule' })
    const long = page.getByRole('checkbox', { name: 'Long title' })
    for (const { width } of sizes) {
      await page.setViewportSize({ width, height: 900 })
      await expect(layout.getByRole('heading', { level: 2 })).toHaveCount(1)
      await expect(layout.getByRole('heading', { name: 'Sessions', level: 3 })).toBeVisible()
      const grid = (await layout.locator('.blui-grid').boundingBox())!
      for (const header of await headers.all()) {
        const copy = (await header.locator('.blui-header-copy').boundingBox())!
        const action = (await header.getByRole('button').boundingBox())!
        expect(copy.x).toBeCloseTo(grid.x)
        expect(action.height).toBe(48)
        expect(action.x + action.width).toBeLessThanOrEqual(grid.x + grid.width + 1)
        expect(action.y >= copy.y + copy.height).toBe(width < 600)
      }
      await long.check()
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
      await long.uncheck()
      await edit.press('Enter')
      await expect(page.getByRole('heading', { name: 'Editing project' })).toBeVisible()
      await page.getByRole('button', { name: 'Done editing' }).press('Enter')
      await schedule.press('Enter')
      await expect(schedule).toBeDisabled()
      await expect(page.getByRole('region', { name: 'Project schedule' })).toBeVisible()
      await page.getByRole('button', { name: 'Overview', exact: true }).press('Enter')
    }
  })
}

for (const colorScheme of ['light', 'dark'] as const) {
  test('Page Footer and Content Section compose with both headers in ' + colorScheme, async ({ page }) => {
    await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' })
    await page.goto('/#footer')
    const layout = page.locator('.blui-page-layout')
    const section = layout.getByRole('region', { name: 'Sessions' })
    const footer = layout.locator('footer')
    const save = footer.getByRole('button', { name: 'Save changes' })
    const tone = page.getByRole('combobox', { name: 'Section tone' })
    const mode = page.getByRole('combobox', { name: 'Page width' })
    for (const { width, padding } of sizes) {
      await page.setViewportSize({ width, height: 900 })
      await mode.selectOption('page')
      await tone.selectOption('surface')
      await expect(section).toHaveCSS('padding-left', (width >= 1024 ? 24 : width >= 768 ? 20 : 16) + 'px')
      await expect(layout.getByRole('heading', { level: 2 })).toHaveCount(1)
      await expect(section.getByRole('heading', { level: 3 })).toHaveText('Sessions')
      const pageBox = (await layout.boundingBox())!
      const body = (await section.boundingBox())!
      const row = (await footer.boundingBox())!
      const action = (await save.boundingBox())!
      expect(body.x - pageBox.x).toBeCloseTo(padding)
      expect(row.x).toBeCloseTo(body.x)
      expect(row.width).toBeCloseTo(body.width)
      expect(action.height).toBe(48)
      expect(action.y >= (await footer.getByRole('status').boundingBox())!.y + 24).toBe(width < 600)
      await layout.getByRole('button', { name: 'Edit project' }).press('Enter')
      await page.getByRole('textbox', { name: 'Session notes' }).fill('Review')
      await save.press('Enter')
      await expect(footer.getByRole('status')).toHaveText('Changes saved locally.')
      await expect(save).toBeFocused()
      await tone.selectOption('plain')
      await expect(section).toHaveCSS('padding-left', '0px')
      await mode.selectOption('reading')
      expect((await section.boundingBox())!.width).toBeLessThanOrEqual(720)
      await section.getByRole('button', { name: 'View schedule' }).press('Enter')
      await expect(layout.getByRole('heading', { name: 'Project schedule' })).toBeVisible()
      await page.getByRole('button', { name: 'Overview', exact: true }).press('Enter')
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
    }
  })
}

for (const colorScheme of ['light', 'dark'] as const) {
  test('Responsive Visibility preserves page flow and keyboard order in ' + colorScheme, async ({ page }) => {
    await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' })
    await page.goto('/#visibility')
    const layout = page.getByRole('region', { name: 'Project overview' })
    const section = layout.getByRole('region', { name: 'Sessions' })
    const shortcut = section.getByRole('button', { name: 'View details' })
    const save = layout.getByRole('button', { name: 'Save changes' })
    const schedule = section.getByRole('button', { name: 'View schedule' })
    const visibility = section.locator('.blui-responsive-visibility')
    for (const width of [320, 360, 767, 768, 1023, 1024, 1280, 1439, 1440]) {
      await page.setViewportSize({ width, height: 900 })
      await expect(layout.getByRole('heading', { level: 2 })).toHaveCount(1)
      await expect(section.getByRole('heading', { level: 3 })).toHaveText('Sessions')
      await expect(page.getByRole('navigation', { name: 'Workspace' })).toBeVisible()
      await expect(save).toBeVisible()
      await schedule.focus()
      await page.keyboard.press('Tab')
      if (width >= 1024) {
        await expect(shortcut).toBeFocused()
        await shortcut.press('Enter')
        await expect(section.getByText('Review the project notes before the session.')).toBeVisible()
        await page.getByRole('button', { name: 'Hide details' }).press('Enter')
        await page.keyboard.press('Tab')
      } else {
        await expect(shortcut).toHaveCount(0)
        await expect(visibility).toHaveCSS('display', 'none')
      }
      await expect(save).toBeFocused()
      const body = (await section.boundingBox())!
      const footer = (await layout.locator('footer').boundingBox())!
      expect(body.x).toBeCloseTo(footer.x)
      expect(body.width).toBeCloseTo(footer.width)
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
    }
  })
}

for (const colorScheme of ['light', 'dark'] as const) {
  test('Virtualised List scrolls and retains keyboard focus in ' + colorScheme, async ({ page }) => {
    await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' })
    await page.goto('/#list')
    const handle = page.getByRole('separator', { name: 'Session panel' })
    for (const { width } of sizes) {
      await page.setViewportSize({ width, height: 900 })
      await handle.press('Home')
      const start = Number(await handle.getAttribute('aria-valuenow'))
      await handle.press(width >= 1024 ? 'ArrowRight' : 'ArrowDown')
      await expect.poll(async () => Number(await handle.getAttribute('aria-valuenow'))).toBeGreaterThan(start)
      for (const name of ['All sessions', 'Panel sessions']) {
        const list = page.getByRole('listbox', { name })
        const area = list.locator('xpath=../..')
        const active = list.locator('[data-active=true]')
        await list.press('Home')
        await list.press('ArrowDown')
        await list.press('ArrowDown')
        await expect(active).toHaveText('Session 4')
        await list.press('End')
        await expect(active).toHaveText('Session 10000')
        await expect(active).toHaveAttribute('aria-setsize', '10000')
        await list.press('Enter')
        await expect(active).toHaveAttribute('aria-selected', 'true')
        await list.press('PageUp')
        await expect(list).toBeFocused()
        const row = (await active.boundingBox())!
        const viewport = (await area.boundingBox())!
        expect(row.height).toBe(48)
        expect(row.x).toBeCloseTo(viewport.x)
        expect(row.y).toBeGreaterThanOrEqual(viewport.y - 1)
        expect(row.y + row.height).toBeLessThanOrEqual(viewport.y + viewport.height + 1)
        await area.evaluate(el => { el.scrollTop = 240000 })
        await expect(list.locator('[aria-posinset="5001"]')).toBeVisible()
        expect(await list.getByRole('option').count()).toBeLessThan(25)
        await list.press('Home')
        await expect(active).toHaveText('Session 1')
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
    }
  })
}

for (const colorScheme of ['light', 'dark'] as const) {
  test('Infinite Scroll loads and recovers in ' + colorScheme, async ({ page }) => {
    test.setTimeout(60000)
    await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' })
    for (const { width } of sizes) {
      await page.setViewportSize({ width, height: 900 })
      await page.goto('/?width=' + width + '#infinite')
      const handle = page.getByRole('separator', { name: 'Session panel' })
      await handle.press('Home')
      const before = Number(await handle.getAttribute('aria-valuenow'))
      await handle.press(width >= 1024 ? 'ArrowRight' : 'ArrowDown')
      await expect.poll(async () => Number(await handle.getAttribute('aria-valuenow'))).toBeGreaterThan(before)
      for (const name of ['All sessions', 'Panel sessions']) {
        const list = page.getByRole('listbox', { name })
        const area = list.locator('xpath=ancestor::div[contains(@class,"blui-scroll-area")]')
        const status = area.locator('.blui-infinite-status')
        const active = list.locator('[data-active=true]')
        await list.press('End')
        await expect(status).toHaveAttribute('data-state', 'loading')
        await expect(list).toBeFocused()
        if (name === 'Panel sessions') {
          await expect(status).toHaveAttribute('data-state', 'error')
          await expect(active).toHaveText('Session 12')
          await status.getByRole('button', { name: 'Retry' }).press('Enter')
        }
        await expect(active).toHaveAttribute('aria-setsize', '24')
        await expect(active).toHaveText('Session 12')
        await area.evaluate(el => { el.scrollTop = el.scrollHeight })
        await expect(status).toHaveAttribute('data-state', 'end')
        await list.press('End')
        await expect(active).toHaveText('Session 36')
        await expect(active).toHaveAttribute('aria-setsize', '36')
        await expect(list).toBeFocused()
        const row = (await active.boundingBox())!
        const viewport = (await area.boundingBox())!
        expect(row.x).toBeCloseTo(viewport.x)
        expect(row.y + row.height).toBeLessThanOrEqual(viewport.y + viewport.height + 1)
        await list.press('Home')
        await expect(active).toHaveText('Session 1')
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
    }
  })
}

for (const colorScheme of ['light', 'dark'] as const) {
  test('Drag & Drop reorders across pages in ' + colorScheme, async ({ page }) => {
    test.setTimeout(60000)
    await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' })
    for (const { width } of sizes) {
      await page.setViewportSize({ width, height: 900 })
      await page.goto('/?width=' + width + '#drag')
      const list = page.getByRole('listbox', { name: 'Reorder sessions' })
      const area = page.locator('.blui-scroll-area')
      const row = (position: number) => list.locator('[aria-posinset="' + position + '"]')
      const active = list.locator('[data-active=true]')
      await list.press('Home')
      await list.press('ArrowDown')
      await list.press('Space')
      await list.press('ArrowDown')
      await expect(active).toHaveText('Session 4')
      await list.press('Escape')
      await expect(active).toHaveText('Session 2')
      await expect(row(3)).toHaveAttribute('aria-disabled', 'true')
      await list.press('Space')
      await list.press('End')
      await expect(active).toHaveAttribute('aria-setsize', '24')
      await expect(list.locator('[data-drag=source]')).toHaveText('Session 2')
      await list.press('End')
      await expect(active).toHaveAttribute('aria-setsize', '36')
      await list.press('Enter')
      await expect(row(24)).toHaveText('Session 2')
      await expect(list).toBeFocused()
      await list.press('Home')
      await expect(row(3)).toHaveText('Session 3')
      await expect(row(2)).toHaveText('Session 4')
      const from = (await row(1).locator('[data-grip]').boundingBox())!
      const to = (await row(5).boundingBox())!
      expect(from.width).toBeGreaterThanOrEqual(44)
      await page.mouse.move(from.x + 20, from.y + 24)
      await page.mouse.down()
      await page.mouse.move(to.x + 24, to.y + 24, { steps: 8 })
      await expect(row(5)).toHaveAttribute('data-drag', 'target')
      await page.mouse.up()
      await expect(row(5)).toHaveText('Session 1')
      await expect(row(3)).toHaveText('Session 3')
      await list.press('Home')
      const box = (await area.boundingBox())!
      await page.mouse.move(box.x + 24, box.y + 24)
      await page.mouse.down()
      await page.mouse.move(box.x + 24, box.y + box.height - 8)
      await expect.poll(() => area.evaluate(el => el.scrollTop)).toBeGreaterThan(48)
      await page.keyboard.press('Escape')
      await page.mouse.up()
      await expect(row(1)).toHaveText('Session 4')
      await expect(list).toBeFocused()
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
    }
  })
}

test('Drag & Drop supports touch on the grip', async ({ browser, baseURL }) => {
  const page = await browser.newPage({ baseURL, hasTouch: true, viewport: { width: 360, height: 800 } })
  try {
    await page.goto('/#drag')
    const list = page.getByRole('listbox', { name: 'Reorder sessions' })
    const grip = list.locator('[data-grip]').first()
    await grip.scrollIntoViewIfNeeded()
    const box = (await grip.boundingBox())!
    const client = await page.context().newCDPSession(page)
    const start = { x: box.x + 22, y: box.y + 24 }
    await client.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [start] })
    await client.send('Input.dispatchTouchEvent', {
      type: 'touchMove', touchPoints: [{ ...start, y: start.y + 144 }]
    })
    await expect(list.locator('[data-drag=target]')).toHaveText('Session 4')
    await client.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
    await expect(list.locator('[aria-posinset="4"]')).toHaveText('Session 1')
    await expect(list.locator('[aria-posinset="3"]')).toHaveText('Session 3')
  } finally {
    await page.close()
  }
})
