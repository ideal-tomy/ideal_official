'use client'

import { ContactFormWrapper } from '@/components/forms/ContactFormWrapper'
import { LpHeading } from '@/components/services/hub/lp/ServicesLpParts'
import { ContactEstimateDialog } from '@/components/contact/ContactEstimateDialog'
import { contactReplyWindow } from '@/data/contact'
import {
  ContactEstimateProvider,
  useContactEstimate,
} from '@/components/contact/contact-estimate-context'

function ContactIntro() {
  const { openEstimateDialog, attachment } = useContactEstimate()

  return (
    <header className="lg:pt-5 [&_.svc-h2]:text-left!">
      <LpHeading as="h1" lines={['お問い合わせ']} reveal={false} />
      <p className="mt-4 max-w-sm text-base leading-relaxed text-slate-700">
        Webサイトや業務ツールの開発、AIの活用についてご相談いただけます。取り組みたいことをお聞かせください。
      </p>
      <p className="mt-3 text-sm font-semibold text-slate-700">
        {contactReplyWindow}
      </p>
      <button
        type="button"
        className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full border border-[var(--s-brand)] bg-white px-5 text-sm font-bold text-[var(--s-brand)] hover:bg-[var(--s-tint)]"
        onClick={openEstimateDialog}
      >
        質問に答えて概算を作成
      </button>
      {attachment ? (
        <p className="mt-2 text-xs text-slate-600">
          概算PDFをフォームに添付済みです。送信するとメール側にも渡ります。
        </p>
      ) : null}
    </header>
  )
}

export function ContactPageShell() {
  return (
    <ContactEstimateProvider>
      <div className="svc-lp px-4 py-[clamp(40px,7vw,84px)] sm:px-6">
        <div className="mx-auto grid max-w-[1040px] items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.65fr)] lg:grid-rows-[auto_1fr] lg:gap-x-14 lg:gap-y-8">
          <ContactIntro />
          <section
            aria-label="お問い合わせフォーム"
            className="min-w-0 rounded-2xl border border-[var(--s-line)] bg-white p-4 shadow-sm sm:p-8 lg:col-start-2 lg:row-span-2 lg:row-start-1"
          >
            <ContactFormWrapper />
          </section>
        </div>
      </div>
      <ContactEstimateDialog />
    </ContactEstimateProvider>
  )
}
