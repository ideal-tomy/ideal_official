import { test, expect } from '@playwright/test'
import { expectMainNav } from '../helpers'

/**
 * ナビ健全性 + 旧 URL redirect
 * リダイレクトの正本は next.config.ts
 */
test.describe('スモーク: ナビと redirect', () => {
  test('主要ナビが表示される', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/')
    await expect(page.locator('#services-lp')).toHaveAttribute('data-ready', '')
    await expectMainNav(page)
  })

  test('旧 blockchain サービス URL は LAB の思想へ redirect', async ({ page }) => {
    await page.goto('/services/blockchain-development')
    await expect(page).toHaveURL(/\/lab#philosophy$/)
  })

  test('旧 metaverse サービス URL は LAB へ redirect', async ({ page }) => {
    await page.goto('/services/metaverse')
    await expect(page).toHaveURL(/\/lab\/?$/)
  })
})
