import { expect, test, type Page } from '@playwright/test'

const stepIds = ['ask-consult', 'ask-scope', 'ask-trial', 'ask-contract', 'ask-next']

async function expectStepPosition(page: Page, id: string) {
  await expect.poll(() => page.locator(`#${id}`).evaluate(
    (element) => Math.abs(element.getBoundingClientRect().top - parseFloat(getComputedStyle(element).scrollMarginTop)),
  )).toBeLessThan(4)
}

test('PCの追従ナビから各ステップへ移動でき、試算と問い合わせを利用できる', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto('/how-we-work')
  const nav = page.getByRole('navigation', { name: '相談から契約、その後まで' })
  await expect(nav.getByRole('link')).toHaveCount(5)
  const desktopCards = await page.locator('.hww-detail article').evaluateAll(
    (cards) => cards.map((card) => card.getBoundingClientRect().top),
  )
  expect(new Set(desktopCards).size).toBe(1)
  for (const selector of ['.hww-detail__head', '.hww-detail__body', '.hww-detail__boundary']) {
    const tops = await page.locator(selector).evaluateAll(
      (blocks) => blocks.map((block) => block.getBoundingClientRect().top),
    )
    expect(tops).toHaveLength(5)
    expect(new Set(tops).size).toBe(1)
  }
  await expect(page.locator('.hww-detail__step').first()).toHaveCSS('color', 'rgb(0, 0, 0)')
  await expect(nav.locator('[aria-current]')).toHaveCount(0)
  for (const id of [...stepIds, stepIds[0]]) {
    const link = nav.locator(`a[href="#${id}"]`)
    await link.click()
    await expectStepPosition(page, id)
    await expect(link).toHaveAttribute('aria-current', 'location')
  }

  await expect(page.getByRole('link', { name: /正式な見積もりを問い合わせる/ })).toHaveAttribute('href', '/contact')
  const slider = page.locator('#roi input[type="range"]').first()
  const initial = await slider.inputValue()
  await slider.press('ArrowRight')
  await expect(slider).not.toHaveValue(initial)
  await expect(nav.locator('[aria-current]')).toHaveCount(0)
})

test('スマホは右端ボタンから5段をスクロールして選べる', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 620 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/how-we-work#ask-trial')
  await expectStepPosition(page, 'ask-trial')
  const trigger = page.getByRole('button', { name: '契約の流れ' })
  const bounds = await trigger.boundingBox()
  expect(bounds?.width).toBeGreaterThan(bounds?.height ?? 0)
  expect((bounds?.x ?? 0) + (bounds?.width ?? 0)).toBeGreaterThan(350)
  expect(bounds?.y).toBeGreaterThan(56)
  expect(bounds?.y).toBeLessThan(80)
  const mobileCards = await page.locator('.hww-detail article').evaluateAll(
    (cards) => cards.map((card) => card.getBoundingClientRect().left),
  )
  expect(new Set(mobileCards).size).toBe(1)
  const initialScroll = await page.evaluate(() => scrollY)
  await trigger.click()
  let dialog = page.getByRole('dialog', { name: '契約の流れ' })
  await expect(dialog).toBeVisible()
  const list = dialog.getByRole('navigation')
  await expect(list.getByRole('link')).toHaveCount(5)
  expect(await list.evaluate((element) => element.scrollHeight > element.clientHeight)).toBe(true)
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
  await expect(trigger).toBeFocused()
  expect(await page.evaluate(() => scrollY)).toBe(initialScroll)

  await trigger.click()
  dialog = page.getByRole('dialog', { name: '契約の流れ' })
  await dialog.locator('a[href="#ask-next"]').click()
  await expect(dialog).toBeHidden()
  await expectStepPosition(page, 'ask-next')
  await expect(page.locator('#ask-next')).toBeFocused()
  await expect(page).toHaveURL(/#ask-next$/)
  await page.goBack()
  await expectStepPosition(page, 'ask-trial')

  await trigger.click()
  await page.setViewportSize({ width: 1280, height: 900 })
  await expect(dialog).toBeHidden()
  await expect(page.getByRole('navigation', { name: '相談から契約、その後まで' })).toBeVisible()
})
