import { expect, test, type Page } from '@playwright/test'

const ids = [
  'construction-record',
  'customer-support',
  'shift',
  'quality-incident',
  'kaigo-handoff',
  'logistics-dispatch',
  'approval-inspection',
  'childcare-records',
  'field-dandori',
  'disaster-facilities',
]

async function expectActiveCard(page: Page, id: string) {
  const anchor = page.locator(`#demo-${id}`)
  const heading = anchor.locator('+ [data-stack-card] h2')
  await expect.poll(() => anchor.evaluate((element) => {
    const margin = parseFloat(getComputedStyle(element).scrollMarginTop)
    return Math.abs(element.getBoundingClientRect().top - margin)
  })).toBeLessThan(4)
  await expect(heading).toBeInViewport()
  await expect.poll(() => heading.evaluate((element) => {
    const rect = element.getBoundingClientRect()
    return element.contains(document.elementFromPoint(rect.left + 4, rect.top + 8))
  })).toBe(true)
}

test('PCの目次からすべてのカードへ移動し、末尾から先頭に戻れる', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto('/demos')
  const toc = page.getByRole('navigation', { name: 'デモ目次' })
  await expect(toc.getByRole('link')).toHaveCount(ids.length)
  for (const id of [...ids, ids[0]]) {
    const link = toc.locator(`a[href="#demo-${id}"]`)
    await link.click()
    await expectActiveCard(page, id)
    await expect(link).toHaveAttribute('aria-current', 'location')
  }
})

test('スマホでアンカーを直接開き、折りたたみ目次で別のカードへ移動できる', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/demos#demo-shift')
  await expectActiveCard(page, 'shift')

  const disclosure = page.locator('details').filter({ hasText: 'デモ目次' })
  await disclosure.locator('summary').click()
  const link = disclosure.getByRole('link', { name: '業種別の案内チャットを試す' })
  await link.focus()
  await link.press('Enter')
  await expect(disclosure).not.toHaveAttribute('open', '')
  await expectActiveCard(page, 'customer-support')

  await page.goBack()
  await expectActiveCard(page, 'shift')
})
