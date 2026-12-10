/**
 * サイト案内 — チャットを開いたときの説明
 */

import type { ConciergePageContext } from '../page-context'

export function getGuideOpening(pageContext: ConciergePageContext | undefined): string {
  if (pageContext?.pageType === 'demo') {
    return '公開デモについて、サイトで確認できる内容と参照先をお伝えします。'
  }
  return 'デモや進め方について、サイトで確認できる内容と参照先をお伝えします。'
}
