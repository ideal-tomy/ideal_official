import Link from 'next/link'
import {
  buildDetailHref,
  getSolutionLinksForSection,
  type PhilosophySectionId,
} from '@/data/philosophy/solution-links'

interface PhilosophySolutionLinkProps {
  sectionId: PhilosophySectionId
  className?: string
}

/**
 * Philosophy セクション末尾 — 技術デモへの解決案カード
 */
export function PhilosophySolutionLink({
  sectionId,
  className = '',
}: PhilosophySolutionLinkProps) {
  const links = getSolutionLinksForSection(sectionId)

  if (links.length === 0) return null

  return (
    <div className={`lab-related ${className}`}>
      {links.map((link) => {
        const cta =
          link.ctaLabel ??
          (link.status === 'planned' ? '概要を見る（準備中）' : '解決案を見る')
        return (
          <p key={`${link.philosophySectionId}-${link.detailSlug}`}>
            解決案のデモ。{link.description}
            <Link href={buildDetailHref(link.detailSlug, link.philosophySectionId)}>
              関連：{link.title} {cta} →
            </Link>
          </p>
        )
      })}
    </div>
  )
}
