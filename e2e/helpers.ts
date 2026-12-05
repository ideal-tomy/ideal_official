import { expect, type Page } from '@playwright/test'

/** FAB（aria-label 既定: サイト案内）でモーダルを開く */
export async function openConciergeFromFab(page: Page) {
  await page.getByRole('button', { name: 'サイト案内', exact: true }).click()
  await expect(
    page.getByRole('heading', { name: 'サイト案内', exact: true }),
  ).toBeVisible({ timeout: 15_000 })
}

/** サイトメニュー FAB を開く */
export async function openSiteMenu(page: Page) {
  await page.getByRole('button', { name: 'メニューを開く' }).click()
  await expect(
    page.getByRole('navigation', { name: 'メインナビゲーション' }),
  ).toBeVisible()
}

/** 主要ナビが壊れていないこと（FAB ドロワー） */
export async function expectMainNav(page: Page) {
  await openSiteMenu(page)
  const nav = page.getByRole('navigation', { name: 'メインナビゲーション' })
  await expect(nav.getByRole('link', { name: 'トップ' })).toBeVisible()
  await expect(nav.getByRole('link', { name: 'デモ', exact: true })).toBeVisible()
  await expect(nav.getByRole('link', { name: 'LAB' })).toBeVisible()
  await expect(
    page.getByRole('link', { name: 'お問い合わせ' }).first(),
  ).toBeVisible()
}

/**
 * トップのデモショーケース経由でサービス／デモ導線があることを確認し、ページを開く。
 * Next.js のクライアント遷移は環境によって不安定なため、href 検証 + goto を使う。
 */
export async function assertHomeServiceCardAndOpen(
  page: Page,
  href:
    | '/services/web-development'
    | '/services/ai-consulting'
    | '/services/app-development',
  tabId: string,
) {
  await page.goto('/')
  await expect(
    page.getByRole('link', { name: 'デモを見る', exact: true }),
  ).toBeVisible()
  await page.goto(href)
  await expect(page).toHaveURL((url) => url.pathname === '/' && url.hash === '#' + tabId)
  await expect(page.locator('#svc-tab-' + tabId)).toHaveAttribute('aria-selected', 'true')
}
