import Image from 'next/image'
import Link from 'next/link'
import {
  DemoIntroAudienceBand,
  DemoIntroClosingSection,
} from '@/components/demo-intro/DemoIntroAppStoreSections'
import { DemoIntroCapabilityBlock } from '@/components/demo-intro/DemoIntroCapabilityBlock'
import { demoIntroHref } from '@/data/demo-first/top-featured-demos'
import type { DemoIntro } from '@/data/demo-intro/demos'
import type {
  DemoIntroAppStoreView,
  DemoIntroImage,
  DemoIntroStory,
} from '@/data/demo-intro/stories'

type Props = {
  demo: DemoIntro
  story: DemoIntroStory
  related: DemoIntro[]
  backHref: string
}

const sectionTitle =
  'break-keep text-[clamp(20px,5vw,30px)] font-black leading-[1.45] text-[var(--df-text)]'

function Lines({ lines }: { lines: string[] }) {
  return lines.map((line) => (
    <span key={line} className="block">
      {line}
    </span>
  ))
}

function buildDemoSubHref(baseHref: string, path?: string): string {
  if (!path) return baseHref
  try {
    const url = new URL(baseHref)
    url.pathname = path
    return url.toString()
  } catch {
    return baseHref
  }
}

function TryButton({
  href,
  label,
  pill = false,
}: {
  href: string
  label: string
  pill?: boolean
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-[46px] items-center justify-center gap-2 ${
        pill ? 'rounded-full' : 'rounded-[var(--df-radius-btn)]'
      } bg-[var(--df-primary)] px-6 py-3 text-sm font-bold text-[var(--df-on-primary)] transition-colors hover:bg-[var(--df-primary-hover)] md:text-base`}
    >
      {label}
      <span aria-hidden>↗</span>
      <span className="sr-only">（別タブで開きます）</span>
    </a>
  )
}

function StepImage({ image, alt }: { image: DemoIntroImage; alt: string }) {
  const landscape = image.width > image.height
  return (
    <div
      className="relative overflow-hidden rounded-xl border border-[var(--site-border)] bg-[var(--df-bg-card)]"
      style={{ aspectRatio: landscape ? `${image.width} / ${image.height}` : '3 / 4' }}
    >
      <Image
        src={image.src}
        alt={alt}
        fill
        sizes="(min-width: 768px) 340px, 78vw"
        className="object-cover object-top"
      />
    </div>
  )
}

function AppStorePreviewGallery({
  previewTitle,
  previews,
}: {
  previewTitle: string
  previews: DemoIntroAppStoreView['previews']
}) {
  if (!previews.length) return null

  return (
    <section aria-labelledby="demo-intro-preview" className="bg-[var(--df-bg-blue)] py-10 md:py-14">
      <div className="mx-auto w-[min(100%-40px,960px)]">
        <h2 id="demo-intro-preview" className={sectionTitle}>
          {previewTitle}
        </h2>
      </div>
      <ol
        aria-label={`${previews.length}つの画面プレビュー`}
        className="mx-auto mt-6 flex w-full snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-2 md:grid md:w-[min(100%-40px,960px)] md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0"
      >
        {previews.map((card, index) => (
          <li
            key={card.label}
            className="flex shrink-0 basis-[80%] snap-start flex-col overflow-hidden rounded-3xl border border-[var(--site-border)] bg-[var(--df-bg)] p-3 shadow-sm md:basis-auto md:p-4"
          >
            <div
              className="relative mx-auto w-full max-h-[400px] overflow-hidden rounded-2xl border border-[var(--site-border)] bg-[var(--df-bg-card)] shadow-sm"
              style={{ aspectRatio: '390 / 600' }}
            >
              <Image
                src={card.image.src}
                alt={card.alt}
                fill
                priority={index === 0}
                sizes="(min-width: 768px) 280px, 72vw"
                className="object-cover"
                style={{ objectPosition: card.objectPosition ?? 'center top' }}
              />
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

function AppIcon() {
  return (
    <div
      aria-hidden
      className="grid h-[72px] w-[72px] shrink-0 place-items-center rounded-[20px] border border-[var(--site-border)] bg-[var(--df-bg-blue)] text-[var(--df-primary)] shadow-sm md:h-[84px] md:w-[84px] md:rounded-[23px]"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-9 w-9 md:h-11 md:w-11"
      >
        <path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h1.6l1.3-1.8A1.5 1.5 0 0 1 10.6 3.5h2.8a1.5 1.5 0 0 1 1.2.7L15.9 6h1.6A2.5 2.5 0 0 1 20 8.5v8.5a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 17V8.5Z" />
        <circle cx="12" cy="12.5" r="3.2" />
      </svg>
    </div>
  )
}

function AppStoreIntroPage({
  demo,
  story,
  view,
  backHref,
}: Props & { view: DemoIntroAppStoreView }) {
  const usesCapability = Boolean(view.guideSteps?.length || view.tipTitle)

  return (
    <article className="bg-[var(--df-bg)] pb-16 text-[var(--df-text)]">
      <div className="mx-auto w-[min(100%-40px,960px)]">
        <div className="flex items-center justify-between gap-4 py-4 text-xs text-[var(--site-fg-muted)]">
          <Link
            href={backHref}
            className="inline-flex min-h-[44px] items-center font-bold text-[var(--df-primary)] hover:text-[var(--df-primary-hover)]"
          >
            ← 一覧へ
          </Link>
          <span>ideal / {demo.category}</span>
        </div>

        <section aria-labelledby="demo-intro-title" className="pt-2 pb-8 md:pt-4 md:pb-10">
          <div className="flex items-center gap-4 md:gap-5">
            <AppIcon />
            <div className="min-w-0">
              <p className="text-xs font-bold text-[var(--df-primary)] md:text-sm">
                {story.eyebrow}
              </p>
              <h1
                id="demo-intro-title"
                className="mt-1.5 break-keep text-[clamp(24px,6vw,38px)] font-black leading-[1.35] tracking-[-0.02em]"
              >
                <Lines lines={story.title} />
              </h1>
            </div>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-[var(--site-fg)]/85 md:text-base">
            {story.intro.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </p>

          <div className="mt-6">
            <TryButton href={demo.tryHref} label={story.cta} pill />
          </div>

          <dl className="mt-7 grid grid-cols-3 divide-x divide-[var(--site-border)] border-y border-[var(--site-border)] py-4 text-center md:max-w-[540px] md:text-left">
            {story.meta.map(([label, value], index) => (
              <div key={label} className={index > 0 ? 'px-2 md:pl-6' : 'px-2 md:pl-0 md:pr-4'}>
                <dt className="text-[11px] text-[var(--site-fg-muted)]">{label}</dt>
                <dd className="mt-1 break-keep text-xs font-bold leading-snug md:text-sm">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      <AppStorePreviewGallery previewTitle={story.previewTitle} previews={view.previews} />
      {usesCapability ? (
        <DemoIntroCapabilityBlock view={view} demoHref={demo.tryHref} ctaLabel={story.cta} />
      ) : null}

      <div className="mx-auto w-[min(100%-40px,960px)]">
          {!usesCapability ? (
            <>
              <section
                aria-labelledby="demo-intro-changes"
                className="border-b border-[var(--site-border)] py-10 md:py-14"
              >
                <p className="text-xs font-bold text-[var(--df-primary)]">{view.changeEyebrow}</p>
                <h2 id="demo-intro-changes" className={`mt-2 ${sectionTitle}`}>
                  <Lines lines={view.changeTitle} />
                </h2>
                <ul className="mt-6 divide-y divide-[var(--site-border)]">
                  {story.changes.map(([before, after], index) => (
                    <li key={before} className="flex items-center gap-4 py-4 md:gap-5">
                      <span className="shrink-0 text-xs font-bold text-[var(--df-primary)]">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs text-[var(--site-fg-muted)]">{before}</p>
                        <p className="mt-1 text-sm font-bold leading-snug text-[var(--df-text)] md:text-base">
                          {after}
                        </p>
                      </div>
                      <span aria-hidden className="shrink-0 text-[var(--df-primary)]">
                        ↗
                      </span>
                    </li>
                  ))}
                </ul>
                <details className="group mt-4 border-t border-[var(--site-border)]">
                  <summary className="flex min-h-[52px] cursor-pointer list-none items-center justify-between gap-4 py-3 text-sm font-bold [&::-webkit-details-marker]:hidden">
                    {view.backgroundTitle}
                    <span
                      aria-hidden
                      className="shrink-0 text-[var(--df-primary)] transition-transform group-open:rotate-45"
                    >
                      ＋
                    </span>
                  </summary>
                  <div className="space-y-3 pb-4 text-sm leading-relaxed text-[var(--site-fg)]/80">
                    <p>{view.backgroundAudience}</p>
                    <ul className="list-disc space-y-2 pl-5">
                      {view.backgroundProblems.map((problem) => (
                        <li key={problem}>{problem}</li>
                      ))}
                    </ul>
                    <p>{view.backgroundApproach}</p>
                  </div>
                </details>
                <p className="mt-3 text-xs leading-relaxed text-[var(--site-fg-muted)]">
                  {view.changeNote}
                </p>
              </section>
              <section
                aria-labelledby="demo-intro-details"
                className="border-b border-[var(--site-border)] py-10 md:py-14"
              >
                <p className="text-xs font-bold text-[var(--df-primary)]">{view.detailsEyebrow}</p>
                <h2 id="demo-intro-details" className={`mt-2 ${sectionTitle}`}>
                  {view.detailsTitle}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[var(--site-fg-muted)]">
                  {view.detailsLead}
                </p>
                <div className="mt-5 divide-y divide-[var(--site-border)] border-t border-[var(--site-border)]">
                  {view.details.map((item, index) => (
                    <details key={item.title} className="group">
                      <summary className="flex min-h-[52px] cursor-pointer list-none items-center gap-3 py-3 text-sm font-bold [&::-webkit-details-marker]:hidden">
                        <span className="shrink-0 text-xs font-bold text-[var(--df-primary)]">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span className="flex-1">{item.title}</span>
                        <span
                          aria-hidden
                          className="shrink-0 text-[var(--df-primary)] transition-transform group-open:rotate-45"
                        >
                          ＋
                        </span>
                      </summary>
                      <div className="space-y-4 pb-5 text-sm leading-relaxed text-[var(--site-fg)]/80">
                        {item.points.map((point) => (
                          <div key={point.heading} className="space-y-1.5">
                            <h3 className="text-sm font-bold text-[var(--df-text)]">{point.heading}</h3>
                            <p>{point.body}</p>
                            <p className="text-xs text-[var(--site-fg-muted)]">
                              <span className="font-bold text-[var(--df-primary)]">見るポイント：</span>
                              {point.look}
                            </p>
                          </div>
                        ))}
                        <div className="space-y-1.5">
                          <h3 className="text-sm font-bold text-[var(--df-text)]">操作の流れ</h3>
                          <p>{item.flow}</p>
                          {item.note ? <p>{item.note}</p> : null}
                        </div>
                        {item.linkLabel ? (
                          <div>
                            <a
                              href={buildDemoSubHref(demo.tryHref, item.linkPath)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-[var(--df-primary)] underline underline-offset-4 hover:text-[var(--df-primary-hover)]"
                            >
                              {item.linkLabel}
                              <span aria-hidden>↗</span>
                              <span className="sr-only">（別タブで開きます）</span>
                            </a>
                          </div>
                        ) : null}
                      </div>
                    </details>
                  ))}
                </div>
              </section>
            </>
          ) : (
            <DemoIntroAudienceBand view={view} demoHref={demo.tryHref} ctaLabel={story.cta} />
          )}

          {!usesCapability ? (
            <DemoIntroClosingSection view={view} demoHref={demo.tryHref} ctaLabel={story.cta} />
          ) : null}
      </div>
    </article>
  )
}

/** /demo/intro/[id] — トップの代表デモから開く紹介ページ */
export function DemoIntroPage({ demo, story, related, backHref }: Props) {
  if (story.appStoreView) {
    return (
      <AppStoreIntroPage
        demo={demo}
        story={story}
        view={story.appStoreView}
        related={related}
        backHref={backHref}
      />
    )
  }

  return (
    <article className="bg-[var(--df-bg)] pb-16 text-[var(--df-text)]">
      <div className="mx-auto w-[min(100%-40px,1080px)]">
        <div className="flex items-center justify-between gap-4 py-4 text-xs text-[var(--site-fg-muted)]">
          <Link
            href={backHref}
            className="font-bold text-[var(--df-primary)] hover:text-[var(--df-primary-hover)]"
          >
            ← 一覧へ
          </Link>
          <span>ideal / {demo.category}</span>
        </div>

        <section
          aria-labelledby="demo-intro-title"
          className="grid items-center gap-8 pt-4 pb-12 md:grid-cols-[1fr_1.05fr] md:gap-12 md:pt-8 md:pb-16"
        >
          <div>
            <p className="text-sm font-bold text-[var(--df-primary)]">{story.eyebrow}</p>
            <h1
              id="demo-intro-title"
              className="mt-3 break-keep text-[clamp(22px,6.2vw,42px)] font-black leading-[1.4] tracking-[-0.01em]"
            >
              <Lines lines={story.title} />
            </h1>
            <p className="mt-5 text-sm leading-relaxed text-[var(--site-fg)]/80 md:text-base">
              {story.intro.map((line, index) => (
                <span key={line}>
                  {index > 0 ? <br /> : null}
                  {line}
                </span>
              ))}
            </p>
            <div className="mt-7">
              <TryButton href={demo.tryHref} label={story.cta} />
            </div>
            <dl className="mt-8 hidden grid-cols-3 border-y border-[var(--site-border)] py-4 text-center md:grid">
              {story.meta.map(([label, value]) => (
                <div key={label} className="px-2">
                  <dt className="text-[11px] text-[var(--site-fg-muted)]">{label}</dt>
                  <dd className="mt-1 text-sm font-bold leading-snug">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="overflow-hidden rounded-2xl border border-[var(--site-border)] bg-[var(--df-bg-card)] shadow-[0_18px_40px_rgba(26,58,140,0.12)]">
            <Image
              src={story.heroImage.src}
              alt=""
              width={story.heroImage.width}
              height={story.heroImage.height}
              sizes="(min-width: 768px) 540px, 100vw"
              priority
              className="h-auto w-full"
            />
          </div>
        </section>
      </div>

      <section aria-labelledby="demo-intro-preview" className="bg-[var(--df-bg-blue)] py-12 md:py-16">
        <div className="mx-auto w-[min(100%-40px,1080px)]">
          <h2 id="demo-intro-preview" className={sectionTitle}>
            {story.previewTitle}
          </h2>
        </div>
        <ol className="mx-auto mt-6 flex w-full snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-2 md:grid md:w-[min(100%-40px,1080px)] md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0">
          {story.steps.map((step, index) => (
            <li
              key={step.headline}
              className="flex shrink-0 basis-[78%] snap-start flex-col gap-3 rounded-2xl bg-[var(--df-bg)] p-4 md:basis-auto"
            >
              <div className="flex items-center gap-3">
                <span
                  aria-hidden
                  className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[var(--df-primary)] text-sm font-bold text-[var(--df-on-primary)]"
                >
                  {index + 1}
                </span>
                <h3 className="break-keep text-base font-bold leading-snug md:text-lg">
                  {step.headline}
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-[var(--site-fg)]/75">{step.subtitle}</p>
              <div className="mt-auto">
                <StepImage image={step.image} alt={step.alt} />
              </div>
            </li>
          ))}
        </ol>
      </section>

      <div className="mx-auto w-[min(100%-40px,1080px)]">
        <section aria-labelledby="demo-intro-changes" className="py-12 md:py-16">
          <h2 id="demo-intro-changes" className={sectionTitle}>
            このツールで変わること
          </h2>
          <ul className="mt-6 space-y-3">
            {story.changes.map(([before, after]) => (
              <li
                key={before}
                className="grid gap-2 rounded-2xl border border-[var(--site-border)] p-4 md:grid-cols-[1fr_auto_1fr] md:items-center md:gap-6 md:p-5"
              >
                <p className="text-sm text-[var(--site-fg-muted)]">{before}</p>
                <span aria-hidden className="text-[var(--df-primary)] md:text-lg">
                  <span className="md:hidden">↓</span>
                  <span className="hidden md:inline">→</span>
                </span>
                <p className="font-bold text-[var(--df-text)]">{after}</p>
              </li>
            ))}
          </ul>
        </section>

        <section
          aria-labelledby="demo-intro-conditions"
          className="border-t border-[var(--site-border)] py-12 md:py-16"
        >
          <h2 id="demo-intro-conditions" className={sectionTitle}>
            体験について
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[var(--site-fg)]/80 md:text-base">
            {story.conditionSummary.join('')}
          </p>
          <details className="group mt-6 rounded-2xl border border-[var(--site-border)] bg-[var(--df-bg-card)]">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-4 font-bold md:p-5 [&::-webkit-details-marker]:hidden">
              {story.conditionTitle}
              <span
                aria-hidden
                className="text-[var(--df-primary)] transition-transform group-open:rotate-45"
              >
                ＋
              </span>
            </summary>
            <ul className="list-disc space-y-2 px-8 pb-5 text-sm leading-relaxed text-[var(--site-fg)]/80 md:px-10">
              {story.conditions.map((condition) => (
                <li key={condition}>{condition}</li>
              ))}
            </ul>
          </details>
        </section>

        <section
          aria-labelledby="demo-intro-closing"
          className="rounded-3xl bg-[var(--df-bg-blue)] px-6 py-10 text-center md:py-14"
        >
          <h2 id="demo-intro-closing" className={sectionTitle}>
            {story.closingTitle}
          </h2>
          <p className="mt-3 text-sm text-[var(--site-fg)]/80 md:text-base">{story.closing}</p>
          <div className="mt-6">
            <TryButton href={demo.tryHref} label={story.cta} />
          </div>
        </section>

        {related.length ? (
          <nav aria-labelledby="demo-intro-related" className="pt-12 md:pt-16">
            <h2 id="demo-intro-related" className={sectionTitle}>
              関連するデモも見る
            </h2>
            <ul className="mt-6 grid gap-3 md:grid-cols-3">
              {related.map((item) => (
                <li key={item.id}>
                  <Link
                    href={demoIntroHref(item.id)}
                    className="flex h-full items-center justify-between gap-4 rounded-2xl border border-[var(--site-border)] p-4 transition-colors hover:border-[var(--df-primary)]"
                  >
                    <span>
                      <span className="block text-sm font-bold leading-snug">{item.plain}</span>
                      <span className="mt-1 block text-xs text-[var(--site-fg-muted)]">
                        {item.category}
                      </span>
                    </span>
                    <span aria-hidden className="text-[var(--df-primary)]">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
      </div>
    </article>
  )
}
