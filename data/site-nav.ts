export type SiteNavLink = {
  href: string
  label: string
}

/** モバイルドロワー・フッター共通のメインメニュー */
export const mainSiteNavLinks: SiteNavLink[] = [
  { href: '/', label: 'トップ' },
  { href: '/demos', label: 'デモ' },
  { href: '/how-we-work', label: '導入の流れ' },
  { href: '/research/poc-instrument', label: 'LAB' },
  { href: '/contact', label: 'お問い合わせ' },
]

/** デスクトップヘッダー（トップはロゴ、お問い合わせは CTA） */
export const desktopHeaderNavLinks: SiteNavLink[] = mainSiteNavLinks.filter(
  (item) => item.href !== '/' && item.href !== '/contact',
)