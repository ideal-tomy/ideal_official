'use client'

import { useState, type ReactNode } from 'react'

type Props = {
  children: ReactNode
}

/** スマホでは下段を約5行だけ見せ、フェードと「詳しく見る」で残りを開く。PCでは全文表示 */
export function DemoIntroMobileMore({ children }: Props) {
  const [open, setOpen] = useState(false)

  return (
    <div className="relative">
      <div
        className={
          open
            ? 'md:block'
            : 'relative max-h-[12.5rem] overflow-hidden md:max-h-none md:overflow-visible'
        }
      >
        {children}
        {!open ? (
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-28 bg-gradient-to-b from-transparent via-[color-mix(in_srgb,var(--df-bg)_55%,transparent)] to-[var(--df-bg)] md:hidden"
          />
        ) : null}
      </div>

      {!open ? (
        <div className="relative z-[2] -mt-14 flex justify-center px-5 pb-2 md:hidden">
          <button
            type="button"
            aria-expanded={false}
            onClick={() => setOpen(true)}
            className="flex min-h-[48px] min-w-[11rem] items-center justify-center gap-2 rounded-full border border-[var(--site-border)] bg-[var(--df-bg)] px-6 py-3 text-sm font-bold text-[var(--df-text)] shadow-[0_8px_24px_color-mix(in_srgb,var(--df-text)_8%,transparent)] transition-colors hover:border-[var(--df-primary)]"
          >
            詳しく見る
          </button>
        </div>
      ) : (
        <div className="mx-auto flex w-[min(100%-40px,960px)] justify-center pt-6 md:hidden">
          <button
            type="button"
            aria-expanded={true}
            onClick={() => setOpen(false)}
            className="text-sm font-bold text-[var(--df-primary)] underline underline-offset-4 hover:text-[var(--df-primary-hover)]"
          >
            閉じる
          </button>
        </div>
      )}
    </div>
  )
}