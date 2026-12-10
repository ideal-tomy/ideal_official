import { test, expect } from '@playwright/test'
import { openConciergeFromFab } from '../helpers'

/**
 * サイト案内コンシェルジュ（テンプレ優先）
 */
test.describe('サイト案内コンシェルジュ', () => {
  test('トップから開くと案内チップが表示される', async ({ page }) => {
    await page.addInitScript(() => {
      try {
        sessionStorage.setItem('ideal_welcome_greeted', '1')
      } catch {
        /* ignore */
      }
    })
    await page.goto('/')
    await openConciergeFromFab(page)

    await expect(
      page.getByRole('button', { name: '金額・見積もり' }),
    ).toBeVisible()
    await expect(
      page.getByRole('button', { name: '何ができるか' }),
    ).toBeVisible()
    await expect(
      page.getByRole('button', { name: '活用イメージ' }),
    ).toBeVisible()
    await expect(
      page.getByRole('button', { name: '連絡方法' }),
    ).toBeVisible()
    await expect(
      page.getByRole('button', { name: '進め方・依頼' }),
    ).toBeVisible()
    await expect(
      page.getByRole('button', { name: 'idealの特徴' }),
    ).toBeVisible()

    await expect(
      page.getByRole('button', { name: /Webサイト・LPを作りたい/ }),
    ).toHaveCount(0)
  })

  test('金額チップで見積もりリンクが出る', async ({ page }) => {
    await page.addInitScript(() => {
      try {
        sessionStorage.setItem('ideal_welcome_greeted', '1')
      } catch {
        /* ignore */
      }
    })
    await page.goto('/')
    await openConciergeFromFab(page)

    await page.getByRole('button', { name: '金額・見積もり' }).click()
    await expect(
      page.getByRole('link', { name: '根拠：費用と導入効果の試算' }),
    ).toBeVisible()
    await expect(page.getByRole('link', { name: '根拠：費用と導入効果の試算' })).toHaveAttribute(
      'href',
      '/#roi',
    )
  })

  test('根拠がある質問にだけ答え、範囲外の質問にリンクを添えない', async ({ page }) => {
    await page.addInitScript(() => sessionStorage.setItem('ideal_welcome_greeted', '1'))
    await page.goto('/demo/intro/disaster-facilities')
    await openConciergeFromFab(page)
    const dialog = page.getByRole('dialog', { name: 'サイト案内' })
    const input = dialog.getByRole('textbox', { name: '質問を入力' })
    const send = dialog.getByRole('button', { name: '送信' })
    const lastMessage = dialog.getByRole('log').locator(':scope > div').last()

    await input.fill('このデモでは何を確認できますか？')
    await send.click()
    await expect(lastMessage).toContainText('災害時の開設判定')
    await expect(lastMessage.getByRole('link')).toHaveAttribute('href', '/demo/intro/disaster-facilities')

    await input.fill('問い合わせの返信は何営業日ですか？')
    await send.click()
    await expect(lastMessage).toContainText('1〜2営業日')
    await expect(lastMessage.getByRole('link')).toHaveAttribute('href', '/contact')

    for (const question of ['フランス旅行の費用を教えて', '防災施設コンソールでは何を確認できますか？ 明日の天気も教えて']) {
      await input.fill(question)
      await send.click()
      await expect(lastMessage).toHaveText('その質問に答えられる情報は、サイト内では確認できません。')
      await expect(lastMessage.getByRole('link')).toHaveCount(0)
    }
  })

  test('初回訪問であいさつが出て消える', async ({ page }) => {
    await page.addInitScript(() => {
      try {
        sessionStorage.removeItem('ideal_welcome_greeted')
      } catch {
        /* ignore */
      }
    })
    await page.goto('/')
    await expect(
      page.getByRole('status', { name: 'コンシェルジュからのあいさつ' }),
    ).toBeVisible({ timeout: 10_000 })
    await expect(page.getByText('来てくれてありがとうございます')).toBeVisible()
    await expect(
      page.getByRole('status', { name: 'コンシェルジュからのあいさつ' }),
    ).toBeHidden({ timeout: 15_000 })
  })

  test('フッター直前であいさつが出る（ページごと）', async ({ page }) => {
    await page.addInitScript(() => {
      try {
        sessionStorage.setItem('ideal_welcome_greeted', '1')
        sessionStorage.removeItem('ideal_footer_greeted:/')
      } catch {
        /* ignore */
      }
    })
    await page.goto('/')
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
    await expect(
      page.getByRole('dialog', { name: 'コンシェルジュからのメッセージ' }),
    ).toBeVisible({ timeout: 15_000 })
    await expect(
      page.getByText('読んでくれてありがとうございます'),
    ).toBeVisible()
    // クロスフェード後にボタンのみ吹き出し
    const message = page.getByRole('dialog', { name: 'コンシェルジュからのメッセージ' })
    await expect(message.getByRole('link', { name: 'サービス' })).toBeVisible({
      timeout: 10_000,
    })
    await expect(message.getByRole('link', { name: 'サービス' })).toHaveAttribute(
      'href',
      '/services#steps',
    )
    await expect(page.getByRole('link', { name: 'お問い合わせ' })).toHaveAttribute(
      'href',
      '/contact',
    )
    // チップ表示後はありがとう文が消えている（非表示）
    await expect(
      page.getByText('読んでくれてありがとうございます'),
    ).toBeHidden({ timeout: 5_000 })
  })

  test('サービスのフッターはお問い合わせ導線', async ({ page }) => {
    await page.addInitScript(() => {
      try {
        sessionStorage.setItem('ideal_welcome_greeted', '1')
        sessionStorage.removeItem('ideal_footer_greeted:/services')
      } catch {
        /* ignore */
      }
    })
    await page.goto('/services')
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
    await expect(
      page.getByRole('dialog', { name: 'コンシェルジュからのメッセージ' }),
    ).toBeVisible({ timeout: 15_000 })
    await expect(page.getByRole('link', { name: 'お問い合わせ' })).toBeVisible({
      timeout: 10_000,
    })
    await expect(page.getByRole('link', { name: 'お問い合わせ' })).toHaveAttribute(
      'href',
      '/contact',
    )
  })
})
