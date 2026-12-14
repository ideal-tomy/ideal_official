const productionUrl = 'https://ideal-dao.com'
const configured = new URL(process.env.NEXT_PUBLIC_SITE_URL?.trim() || productionUrl)

// 旧設定やサンプル値が残っていても、検索用のURLは正式ドメインに統一する。
export const siteUrl = ['ideal-dao.com', 'www.ideal-dao.com', 'ideal.example.com', 'example.com']
  .includes(configured.hostname) ? productionUrl : configured.origin
