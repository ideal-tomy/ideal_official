'use client'

/**
 * ContactForm コンポーネント
 *
 * 問い合わせフォーム（クライアントコンポーネント）
 * react-hook-form + zod でバリデーション
 * 送信先: POST /api/contact/submit（CONTACT_WEBHOOK_URL と Turnstile 必須）
 */

import { useState, useMemo, useEffect, useRef } from 'react'
import { useSearchParams } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { getServiceLabel } from '@/data/services/service-links'
import {
  takeContactPrefillFromSession,
  clearStagedConciergePrefill,
} from '@/lib/concierge/contact-prefill'
import { useContactEstimate } from '@/components/contact/contact-estimate-context'

const contactSchema = z.object({
  name: z
    .string()
    .min(1, '名前を入力してください')
    .min(2, '名前は2文字以上で入力してください'),
  email: z
    .string()
    .min(1, 'メールアドレスを入力してください')
    .email('有効なメールアドレスを入力してください'),
  company: z.string().optional(),
  message: z
    .string()
    .min(1, 'メッセージを入力してください')
    .min(10, 'メッセージは10文字以上で入力してください'),
  website: z.string().optional(),
})

type ContactFormData = z.infer<typeof contactSchema>

const fieldLabel = 'mb-2 block text-sm font-bold'
const fieldControl = 'block w-full rounded-lg border border-[var(--s-line)] bg-[var(--s-mist)] px-3.5 py-2.5 text-base text-[var(--s-night)] placeholder:text-slate-500 focus:border-[var(--s-brand)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--s-brand)] aria-invalid:border-red-600'
const fieldError = 'mt-1.5 text-sm text-red-700'

function buildDefaultMessage(
  intent: string | null,
  serviceId: string | null,
  caseSlug: string | null,
  demoSlug: string | null,
  articleSlug: string | null,
): string {
  const lines: string[] = []
  if (intent === 'ai-chat') {
    lines.push('【AIコンシェルジュ経由のご相談】')
  }
  if (intent === 'concierge') {
    lines.push('【コンシェルジュ（選択内容を整理）経由のご相談】')
  }
  if (intent === 'estimate') {
    lines.push('【質問に答えた概算見積もり（PDF添付）経由のご相談】')
  }
  if (intent === 'gallery') {
    lines.push('【デモ一覧経由のご相談】')
    if (demoSlug) {
      lines.push(`【デモ】${demoSlug}`)
    }
  }
  if (intent === 'cases') {
    lines.push('【活用イメージページ経由のご相談】')
    if (caseSlug) {
      lines.push(`【活用イメージ】${caseSlug}`)
    }
  }
  if (intent === 'article') {
    lines.push('【現場の記事経由のご相談】')
    if (articleSlug) {
      lines.push(`【記事】${articleSlug}`)
    }
  }
  if (serviceId) {
    lines.push(`【相談種別】${getServiceLabel(serviceId)}`)
  }
  if (lines.length === 0) {
    return ''
  }
  lines.push('')
  lines.push('ご相談内容：')
  return lines.join('\n')
}

type TurnstileRenderOptions = {
  sitekey: string
  appearance?: 'always' | 'execute' | 'interaction-only'
  size?: 'compact'
  theme?: 'light' | 'dark' | 'auto'
  language?: string
  callback?: (token: string) => void
  'expired-callback'?: () => void
  'error-callback'?: () => void
}

type TurnstileApi = {
  render: (container: HTMLElement, options: TurnstileRenderOptions) => string
  reset: (widgetId?: string) => void
  remove: (widgetId?: string) => void
}

declare global {
  interface Window {
    turnstile?: TurnstileApi
    onIdealTurnstileLoad?: () => void
  }
}

const TURNSTILE_SCRIPT_ID = 'cf-turnstile-script'
const TURNSTILE_SCRIPT_SRC =
  'https://challenges.cloudflare.com/turnstile/v0/api.js?onload=onIdealTurnstileLoad&render=explicit'

export function ContactForm() {
  const {
    attachment: estimatePdfAttachment,
    serviceIdOverride,
    messagePrefillFromEstimate,
    consumeMessagePrefill,
    clearEstimateAttachment,
  } = useContactEstimate()
  const searchParams = useSearchParams()
  const intentParam = searchParams.get('intent')
  const serviceIdParam = searchParams.get('service')
  const caseSlug = searchParams.get('case')
  const demoSlug = searchParams.get('demo')
  const articleSlug = searchParams.get('article')
  const prefillParam = searchParams.get('prefill')

  const intent = estimatePdfAttachment ? 'estimate' : intentParam
  const serviceId = serviceIdOverride ?? serviceIdParam

  const defaultMessage = useMemo(
    () => buildDefaultMessage(intent, serviceId, caseSlug, demoSlug, articleSlug),
    [intent, serviceId, caseSlug, demoSlug, articleSlug],
  )

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null)
  const [turnstileVisible, setTurnstileVisible] = useState(false)
  const turnstileRef = useRef<HTMLDivElement>(null)
  const widgetIdRef = useRef<string | null>(null)
  const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      company: '',
      message: '',
      website: '',
    },
  })

  useEffect(() => {
    if (prefillParam !== 'session') {
      clearStagedConciergePrefill()
    }

    let message = ''
    if (prefillParam === 'session') {
      message = takeContactPrefillFromSession()?.messageDraft ?? ''
    } else if (prefillParam && prefillParam !== 'session') {
      try {
        message = decodeURIComponent(prefillParam)
      } catch {
        message = prefillParam
      }
    }

    if (!message) {
      message = defaultMessage
    }

    if (message) {
      setValue('message', message, { shouldValidate: true })
    }
  }, [prefillParam, intentParam, serviceIdParam, caseSlug, demoSlug, defaultMessage, setValue])

  useEffect(() => {
    if (!messagePrefillFromEstimate) return
    const prefill = consumeMessagePrefill()
    if (prefill) {
      setValue('message', prefill, { shouldValidate: true })
    }
  }, [messagePrefillFromEstimate, consumeMessagePrefill, setValue])

  const resetTurnstile = () => {
    setTurnstileToken(null)
    if (widgetIdRef.current && window.turnstile) {
      window.turnstile.reset(widgetIdRef.current)
    }
  }

  useEffect(() => {
    const container = turnstileRef.current
    if (!turnstileSiteKey || !container) return

    const observer = new ResizeObserver(() => {
      setTurnstileVisible(container.offsetHeight > 8)
    })
    observer.observe(container)

    let cancelled = false
    const renderWidget = () => {
      if (cancelled || widgetIdRef.current || !turnstileRef.current || !window.turnstile) {
        return
      }
      widgetIdRef.current = window.turnstile.render(turnstileRef.current, {
        sitekey: turnstileSiteKey,
        appearance: 'interaction-only',
        size: 'compact',
        theme: 'light',
        language: 'ja',
        callback: (token) => setTurnstileToken(token),
        'expired-callback': () => setTurnstileToken(null),
        'error-callback': () => setTurnstileToken(null),
      })
    }

    if (window.turnstile) {
      renderWidget()
    } else {
      window.onIdealTurnstileLoad = () => {
        if (!cancelled) renderWidget()
      }
      if (!document.getElementById(TURNSTILE_SCRIPT_ID)) {
        const script = document.createElement('script')
        script.id = TURNSTILE_SCRIPT_ID
        script.src = TURNSTILE_SCRIPT_SRC
        script.async = true
        script.defer = true
        document.head.appendChild(script)
      }
    }

    return () => {
      cancelled = true
      observer.disconnect()
      if (widgetIdRef.current && window.turnstile) {
        window.turnstile.remove(widgetIdRef.current)
        widgetIdRef.current = null
      }
    }
  }, [turnstileSiteKey])

  const onSubmit = async (data: ContactFormData) => {
    if (turnstileSiteKey && !turnstileToken) {
      setSubmitStatus('error')
      setSubmitError('確認が完了していません。しばらくしてから再度お試しください。')
      return
    }

    setIsSubmitting(true)
    setSubmitStatus('idle')
    setSubmitError(null)

    try {
      const res = await fetch('/api/contact/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          company: data.company || undefined,
          message: data.message,
          website: data.website || undefined,
          intent,
          service: serviceId,
          caseSlug,
          turnstileToken,
          estimatePdf: estimatePdfAttachment ?? undefined,
        }),
      })

      const payload = (await res.json().catch(() => null)) as
        | { ok?: boolean; error?: string }
        | null

      if (!res.ok || !payload?.ok) {
        resetTurnstile()
        setSubmitStatus('error')
        setSubmitError(
          payload?.error ??
            '送信に失敗しました。しばらくしてから再度お試しください。',
        )
        return
      }

      setSubmitStatus('success')
      clearStagedConciergePrefill()
      clearEstimateAttachment()
      resetTurnstile()
      reset({
        name: '',
        email: '',
        company: '',
        message: '',
        website: '',
      })
    } catch (error) {
      console.error('送信エラー:', error)
      resetTurnstile()
      setSubmitStatus('error')
      setSubmitError('送信に失敗しました。しばらくしてから再度お試しください。')
    } finally {
      setIsSubmitting(false)
    }
  }

  const showContextBanner =
    intent === 'ai-chat' ||
    intent === 'concierge' ||
    intent === 'estimate' ||
    intent === 'gallery' ||
    intent === 'cases' ||
    Boolean(serviceId)

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate aria-busy={isSubmitting} className="relative space-y-5">
      {showContextBanner && (
        <div className="rounded-lg border border-[var(--s-line)] bg-[var(--s-tint)] px-4 py-3 text-sm text-slate-700">
          {intent === 'ai-chat' && (
            <p>AIコンシェルジュからのお問い合わせです。</p>
          )}
          {intent === 'concierge' && (
            <p>
              コンシェルジュで整理した内容を反映しました。必要に応じて編集できます。
            </p>
          )}
          {intent === 'estimate' && (
            <p>
              質問に答えて作成した概算見積もりPDFを添付します。本文は必要に応じて編集できます。
            </p>
          )}
          {intent === 'gallery' && (
            <p>
              デモ一覧からのお問い合わせです
              {demoSlug ? `（${demoSlug}）` : ''}。
            </p>
          )}
          {intent === 'cases' && (
            <p>
              活用イメージページからのお問い合わせです
              {caseSlug ? `（${caseSlug}）` : ''}。
            </p>
          )}
          {serviceId && <p>ご相談の種別　{getServiceLabel(serviceId)}</p>}
        </div>
      )}

      {estimatePdfAttachment ? (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[var(--s-line)] bg-[var(--s-tint)]/60 px-4 py-3 text-sm text-slate-700">
          <span>
            添付: <strong>{estimatePdfAttachment.filename}</strong>
          </span>
          <button
            type="button"
            className="font-semibold text-[var(--s-brand)] underline-offset-2 hover:underline"
            onClick={() => clearEstimateAttachment()}
          >
            添付を外す
          </button>
        </div>
      ) : null}

      <div>
        <label
          htmlFor="name"
          className={fieldLabel}
        >
          お名前 <span aria-hidden className="ml-1 text-xs font-semibold text-red-700">必須</span>
        </label>
        <input
          id="name"
          type="text"
          {...register('name')}
          className={fieldControl}
          autoComplete="name"
          required
          placeholder="山田 太郎"
          aria-invalid={errors.name ? 'true' : 'false'}
          aria-describedby={errors.name ? 'name-error' : undefined}
        />
        {errors.name && (
          <p
            id="name-error"
            className={fieldError}
            role="alert"
          >
            {errors.name.message}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="email"
          className={fieldLabel}
        >
          メールアドレス <span aria-hidden className="ml-1 text-xs font-semibold text-red-700">必須</span>
        </label>
        <input
          id="email"
          type="email"
          {...register('email')}
          className={fieldControl}
          autoComplete="email"
          required
          placeholder="example@example.com"
          aria-invalid={errors.email ? 'true' : 'false'}
          aria-describedby={errors.email ? 'email-error' : undefined}
        />
        {errors.email && (
          <p
            id="email-error"
            className={fieldError}
            role="alert"
          >
            {errors.email.message}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="company"
          className={fieldLabel}
        >
          会社名 <span className="ml-1 text-xs font-medium text-slate-600">任意</span>
        </label>
        <input
          id="company"
          type="text"
          {...register('company')}
          className={fieldControl}
          autoComplete="organization"
          placeholder="株式会社〇〇"
        />
        <div aria-hidden="true" className="sr-only">
          <label htmlFor="website">会社サイト</label>
          <input
            id="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...register('website')}
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="message"
          className={fieldLabel}
        >
          お問い合わせ内容 <span aria-hidden className="ml-1 text-xs font-semibold text-red-700">必須</span>
        </label>
        <textarea
          id="message"
          rows={6}
          {...register('message')}
          className={`${fieldControl} resize-y`}
          required
          placeholder="いま困っていることや、実現したいことをお聞かせください"
          aria-invalid={errors.message ? 'true' : 'false'}
          aria-describedby={errors.message ? 'message-error' : undefined}
        />
        {errors.message && (
          <p
            id="message-error"
            className={fieldError}
            role="alert"
          >
            {errors.message.message}
          </p>
        )}
      </div>

      <div>
        {turnstileSiteKey ? (
          <div
            ref={turnstileRef}
            className={turnstileVisible ? 'mb-4' : undefined}
          />
        ) : null}
        <button
          type="submit"
          className="svc-btn focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--s-brand)] disabled:cursor-wait disabled:opacity-60 disabled:hover:translate-y-0 disabled:hover:brightness-100"
          disabled={isSubmitting}
        >
          {isSubmitting ? '送信中...' : '送信する'}
        </button>
      </div>

      {submitStatus === 'success' && (
        <div
          className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
          role="status"
        >
          お問い合わせを受け付けました。通常、1〜2営業日以内にご返信します。
        </div>
      )}

      {submitStatus === 'error' && (
        <div
          className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800"
          role="alert"
        >
          {submitError ?? '送信に失敗しました。しばらくしてから再度お試しください。'}
        </div>
      )}
    </form>
  )
}
