import { test, expect } from '@playwright/test'
import { openConciergeFromFab } from '../helpers'

/**
 * シナリオ骨格: トップ → デモ一覧 → 個別デモ（カード直リンク）→ AIコンシェルジュ
 */
test.describe('デモ体験から相談まで', () => {
  test('トップからデモを見てコンシェルジュを開ける', async ({ page }) => {
    await page.goto('/')

    await page.getByRole('link', { name: 'デモを見る', exact: true }).click()
    await expect(page).toHaveURL(/\/demos$/)
    await expect(page.getByRole('heading', { name: '触って試せるシステム開発' })).toBeVisible()

    const cards = page.locator('[data-stack-card]')
    await expect(cards).toHaveCount(10)
    await cards.first().getByRole('link', { name: /くわしく見る/ }).click()
    await expect(page).toHaveURL(/\/demo\/intro\/construction-record$/)
    await expect(page.getByRole('link', { name: '写真整理のデモを開く' }).first()).toBeVisible()

    await openConciergeFromFab(page)
  })
})
