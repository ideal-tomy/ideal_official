import type { Metadata } from 'next'
import Link from 'next/link'
import { ContactFormWrapper } from '@/components/forms/ContactFormWrapper'
import { LpHeading } from '@/components/services/hub/lp/ServicesLpParts'

const description = 'Webサイト・LP制作、業務ツール開発、AI活用のご相談を受け付けています。'

export const metadata: Metadata = {
  title: 'お問い合わせ | ideal',
  description,
  openGraph: {
    title: 'お問い合わせ | ideal',
    description,
  },
}

export default function ContactPage() {
  return (
    <div className="svc-lp px-4 py-[clamp(40px,7vw,84px)] sm:px-6">
      <div className="mx-auto grid max-w-[1040px] items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.65fr)] lg:grid-rows-[auto_1fr] lg:gap-x-14 lg:gap-y-8">
        <header className="lg:pt-5 [&_.svc-h2]:text-left!">
          <LpHeading as="h1" lines={['お問い合わせ']} reveal={false} />
          <p className="mt-4 max-w-sm text-base leading-relaxed text-slate-700">
            Webサイトや業務ツールの開発、AIの活用についてご相談いただけます。取り組みたいことをお聞かせください。
          </p>
          <p className="mt-3 text-sm font-semibold text-slate-700">
            通常、1〜2営業日以内にご返信します。
          </p>
        </header>

        <section aria-label="お問い合わせフォーム" className="min-w-0 rounded-2xl border border-[var(--s-line)] bg-white p-4 shadow-sm sm:p-8 lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <ContactFormWrapper />
        </section>

        <aside className="border-t border-[var(--s-line)] pt-4 lg:col-start-1 lg:row-start-2 lg:self-start">
          <Link href="/#roi" className="inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-bold text-[var(--s-brand)] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4">
            費用と導入効果を試算する
            <span aria-hidden>→</span>
          </Link>
        </aside>
      </div>
    </div>
  )
}
