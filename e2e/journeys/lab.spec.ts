import { test, expect } from '@playwright/test'

/**
 * LAB の正面は計器。思想は次に読む文章。
 */
test.describe('LAB 導線', () => {
  test('ヘッダーの LAB は計器へ進み、思想は別ページにある', async ({ page }) => {
    await page.goto('/')

    await page.getByRole('button', { name: 'メニューを開く' }).click()
    await page
      .getByRole('navigation', { name: 'メインナビゲーション' })
      .getByRole('link', { name: 'LAB' })
      .click()
    await expect(page).toHaveURL(/\/research\/poc-instrument\/?$/)
    await expect(page.getByRole('button', { name: 'メニューを開く' })).toBeVisible()
    await expect(page.getByRole('contentinfo')).toBeVisible()
    await expect(
      page.frameLocator('iframe[title="正直さの物理法則"]').getByRole('link', { name: '思想を読む →' }),
    ).toBeVisible()

    await page.goto('/lab')
    await expect(page.locator('#vision')).toBeVisible()
    await expect(page.locator('#declaration')).toBeVisible()
    await expect(page.locator('a[href="/research/poc-instrument"]').first()).toBeVisible()
    await expect(page.locator('#spatial')).toHaveCount(0)
  })

  test('旧 URL は思想か計器へ移る', async ({ page }) => {
    await page.goto('/philosophy')
    await expect(page).toHaveURL(/\/lab#philosophy$/)

    await page.goto('/research')
    await expect(page).toHaveURL(/\/research\/poc-instrument\/?$/)

    await page.goto('/lab/metaverse')
    await expect(page).toHaveURL(/\/lab\/?$/)

    await page.goto('/research/poc-instrument/loop')
    await expect(page).toHaveURL(/\/research\/poc-instrument#loop$/)
  })
})
