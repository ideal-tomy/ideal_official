'use client'

import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react'
import { useEffect, useMemo, useState } from 'react'
import {
  FLOW_CHOICE_DESC,
  ROOT_CHOICE_DESC,
} from '@/components/contact/contact-estimate-copy'
import { useContactEstimate } from '@/components/contact/contact-estimate-context'
import { getServiceIdForConciergeTrack } from '@/data/services/service-links'
import { buildConciergeResult } from '@/lib/concierge/build-result'
import { buildContactEstimateFloorLines } from '@/lib/concierge/estimate'
import { buildEstimateContactMessagePrefill } from '@/lib/contact/estimate-contact-copy'
import type { FlowAnswer, IdealTrack } from '@/lib/concierge/ideal-flow'
import {
  ROOT_CHOICES,
  STEPS_BY_TRACK,
  type FlowStepDef,
} from '@/lib/concierge/ideal-flow'

type WizardPhase =
  | { kind: 'root' }
  | { kind: 'step'; index: number }
  | { kind: 'result' }

function EstimateOptionCard({
  title,
  description,
  selected,
  onSelect,
}: {
  title: string
  description?: string
  selected: boolean
  onSelect: () => void
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onSelect}
      className={`contact-estimate-option flex w-full max-w-full min-w-0 cursor-pointer items-center justify-between gap-3 rounded-xl border px-3 py-3 text-left transition-all sm:gap-4 sm:px-4 sm:py-3.5 ${
        selected
          ? ''
          : 'border-[#D1D5DB] bg-white hover:border-[#9CA3AF] hover:bg-[#F9FAFB]'
      }`}
    >
      <span className="min-w-0">
        <span className="block text-[14px] font-bold leading-snug text-[#111827] [overflow-wrap:anywhere]">
          {title}
        </span>
        {description ? (
          <span className="mt-1 block text-[12.5px] leading-snug text-[#4B5563] [overflow-wrap:anywhere]">
            {description}
          </span>
        ) : null}
      </span>
      <span className="contact-estimate-radio" aria-hidden />
    </button>
  )
}

export function ContactEstimateDialog() {
  const {
    dialogOpen,
    closeEstimateDialog,
    setEstimateAttachment,
  } = useContactEstimate()

  const [track, setTrack] = useState<IdealTrack | null>(null)
  const [answers, setAnswers] = useState<FlowAnswer[]>([])
  const [phase, setPhase] = useState<WizardPhase>({ kind: 'root' })
  const [attachError, setAttachError] = useState<string | null>(null)
  const [attaching, setAttaching] = useState(false)
  const [selectedRootId, setSelectedRootId] = useState<string | null>(null)
  const [pendingChoiceId, setPendingChoiceId] = useState<string | null>(null)

  const steps = useMemo<FlowStepDef[]>(
    () => (track ? [...STEPS_BY_TRACK[track]] : []),
    [track],
  )
  const stepCountFallback = 2

  useEffect(() => {
    if (!dialogOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [dialogOpen])

  useEffect(() => {
    if (!dialogOpen) return
    setTrack(null)
    setAnswers([])
    setPhase({ kind: 'root' })
    setAttachError(null)
    setAttaching(false)
    setSelectedRootId(null)
    setPendingChoiceId(null)
  }, [dialogOpen])

  const result = useMemo(() => {
    if (!track || phase.kind !== 'result') return null
    return buildConciergeResult(track, answers)
  }, [track, answers, phase.kind])

  const previewTrack =
    track ?? ROOT_CHOICES.find((c) => c.id === selectedRootId)?.track ?? null
  const totalQuestions =
    1 +
    (previewTrack ? STEPS_BY_TRACK[previewTrack].length : stepCountFallback)

  const questionIndex =
    phase.kind === 'root'
      ? 1
      : phase.kind === 'step'
        ? 2 + phase.index
        : totalQuestions

  const progressPercent =
    phase.kind === 'result' ? 100 : Math.round((questionIndex / totalQuestions) * 100)

  const stepIndicatorLabel =
    phase.kind === 'result' ? '算出完了' : `${questionIndex} / ${totalQuestions}`

  const rootChoice = ROOT_CHOICES.find((c) => c.id === selectedRootId)

  function advanceFromRoot() {
    const root = ROOT_CHOICES.find((c) => c.id === selectedRootId)
    if (!root) return
    setTrack(root.track)
    setAnswers([])
    setPhase({ kind: 'step', index: 0 })
    setPendingChoiceId(null)
  }

  function pendingForStep(
    stepIndex: number,
    source: FlowAnswer[] = answers,
  ): string | null {
    if (!track) return null
    const step = STEPS_BY_TRACK[track][stepIndex]
    if (!step) return null
    return source.find((a) => a.stepId === step.id)?.choiceId ?? null
  }

  function advanceFromStep() {
    if (!track || phase.kind !== 'step' || !pendingChoiceId) return
    const step = steps[phase.index]
    const choice = step?.choices.find((c) => c.id === pendingChoiceId)
    if (!step || !choice) return

    const nextAnswers: FlowAnswer[] = [
      ...answers.filter((a) => a.stepId !== step.id),
      { stepId: step.id, choiceId: choice.id, label: choice.label },
    ]
    const nextIndex = phase.index + 1
    if (nextIndex >= steps.length) {
      setAnswers(nextAnswers)
      setPhase({ kind: 'result' })
      return
    }
    setAnswers(nextAnswers)
    setPhase({ kind: 'step', index: nextIndex })
    setPendingChoiceId(pendingForStep(nextIndex, nextAnswers))
  }

  function goBack() {
    if (phase.kind === 'step' && phase.index > 0) {
      const prevIndex = phase.index - 1
      setPhase({ kind: 'step', index: prevIndex })
      setPendingChoiceId(pendingForStep(prevIndex))
      return
    }
    if (phase.kind === 'step' && phase.index === 0) {
      setPhase({ kind: 'root' })
      if (track) {
        const id = ROOT_CHOICES.find((c) => c.track === track)?.id ?? null
        setSelectedRootId(id)
      }
      setPendingChoiceId(null)
      return
    }
    if (phase.kind === 'result' && track) {
      const lastIndex = Math.max(0, steps.length - 1)
      setPhase({ kind: 'step', index: lastIndex })
      setPendingChoiceId(pendingForStep(lastIndex))
    }
  }

  function resetWizard() {
    setTrack(null)
    setAnswers([])
    setPhase({ kind: 'root' })
    setSelectedRootId(null)
    setPendingChoiceId(null)
    setAttachError(null)
  }

  async function attachToContact() {
    if (!track || phase.kind !== 'result') return
    setAttaching(true)
    setAttachError(null)
    try {
      const res = await fetch('/api/contact/estimate-pdf', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ track, answers }),
      })
      const payload = (await res.json().catch(() => null)) as
        | { ok: true; filename: string; contentBase64: string }
        | { ok?: false; error?: string }
        | null
      if (!res.ok || !payload?.ok) {
        setAttachError('PDFの作成に失敗しました。しばらくしてから再度お試しください。')
        return
      }
      const serviceId = getServiceIdForConciergeTrack(track, answers)
      const messagePrefill = buildEstimateContactMessagePrefill(track, answers)
      setEstimateAttachment(
        {
          filename: payload.filename,
          contentBase64: payload.contentBase64,
        },
        serviceId,
        messagePrefill,
      )
      closeEstimateDialog()
    } catch {
      setAttachError('PDFの作成に失敗しました。しばらくしてから再度お試しください。')
    } finally {
      setAttaching(false)
    }
  }

  const remainingAfterRoot = previewTrack
    ? STEPS_BY_TRACK[previewTrack].length
    : stepCountFallback

  const currentStep = phase.kind === 'step' ? steps[phase.index] : null

  return (
    <Dialog open={dialogOpen} onClose={closeEstimateDialog} className="relative z-[1300]">
      <DialogBackdrop className="fixed inset-0 z-[1300] bg-[#0F172A]/50" />
      <div className="contact-estimate-modal-shell fixed inset-0 z-[1301] box-border flex min-w-0 items-center justify-center overflow-hidden p-3 sm:p-4">
        <DialogPanel className="contact-estimate-modal-panel flex max-h-[min(92dvh,calc(100dvh-1.5rem))] min-h-0 min-w-0 flex-col overflow-hidden rounded-2xl border border-[#D1D5DB] bg-white shadow-xl">
          <header className="shrink-0 border-b border-[#E5E7EB] bg-white px-4 pt-4 pb-3 sm:px-6 sm:pt-5 sm:pb-4">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="text-[12px] font-medium text-[#6B7280] tabular-nums">
                  所要時間：約30秒
                </p>
                <DialogTitle className="mt-0.5 text-[18px] leading-snug font-bold tracking-tight text-[#111827] sm:text-[20px]">
                  質問に答えて概算を作成
                </DialogTitle>
              </div>
              <button
                type="button"
                className="h-8 shrink-0 cursor-pointer rounded-lg border border-[#D1D5DB] bg-white px-3 text-[12.5px] font-medium text-[#374151] transition-colors hover:bg-[#F9FAFB]"
                onClick={closeEstimateDialog}
              >
                閉じる
              </button>
            </div>
            <div className="mt-4 flex items-center gap-3">
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#E5E7EB]">
                <div
                  className="h-full bg-[#2563EB] transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <span className="shrink-0 text-[12px] font-semibold whitespace-nowrap text-[#4B5563] tabular-nums">
                {stepIndicatorLabel}
              </span>
            </div>
          </header>

          <div className="min-h-0 min-w-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain bg-white px-4 py-4 sm:px-6 sm:py-5">
            {phase.kind === 'root' ? (
              <div className="space-y-4">
                <div>
                          <h2 className="text-[16px] leading-snug font-bold text-[#111827] [word-break:keep-all]">
                    ご相談の内容に近いものを選んでください
                  </h2>
                  <p className="mt-1 text-[13px] leading-relaxed text-[#4B5563] [word-break:keep-all]">
                    該当するものを1つ選び、「次へ進む」を押してください。
                  </p>
                </div>
                <div className="space-y-2.5" role="radiogroup" aria-label="ご相談の内容">
                  {ROOT_CHOICES.map((choice) => (
                    <EstimateOptionCard
                      key={choice.id}
                      title={choice.label}
                      description={ROOT_CHOICE_DESC[choice.track]}
                      selected={selectedRootId === choice.id}
                      onSelect={() => setSelectedRootId(choice.id)}
                    />
                  ))}
                </div>
              </div>
            ) : null}

            {phase.kind === 'step' && currentStep ? (
              <div className="space-y-4">
                <div>
                  <h2 className="text-[16px] leading-snug font-bold text-[#111827] [word-break:keep-all]">
                    {currentStep.question}
                  </h2>
                  <p className="mt-1 text-[13px] leading-relaxed text-[#4B5563] [word-break:keep-all]">
                    いちばん近いものを選び、フッターのボタンで進んでください。
                  </p>
                </div>
                <div className="space-y-2.5" role="radiogroup" aria-label={currentStep.question}>
                  {currentStep.choices.map((choice) => (
                    <EstimateOptionCard
                      key={choice.id}
                      title={choice.label}
                      description={FLOW_CHOICE_DESC[choice.id]}
                      selected={pendingChoiceId === choice.id}
                      onSelect={() => setPendingChoiceId(choice.id)}
                    />
                  ))}
                </div>
              </div>
            ) : null}

            {phase.kind === 'result' && result ? (
              <div className="space-y-4">
                <div>
                  <h2 className="text-[16px] leading-snug font-bold text-[#111827]">
                    ご選択内容に基づく概算の目安
                  </h2>
                  <p className="mt-1 text-[12.5px] text-[#4B5563]">
                    実際の要件や既存環境により変動します。正式な見積もりは担当者がお伝えします。
                  </p>
                </div>

                <div className="grid grid-cols-1 divide-y overflow-hidden rounded-xl border border-[#D1D5DB] bg-[#F9FAFB] sm:grid-cols-2 sm:divide-x sm:divide-y-0 divide-[#D1D5DB]">
                  <div className="p-4">
                    <div className="text-[12px] font-semibold text-[#4B5563]">
                      概算費用の目安
                    </div>
                    <ul className="mt-2 space-y-2">
                      {(track
                        ? buildContactEstimateFloorLines(track, answers)
                        : []
                      ).map((line) => (
                          <li key={line.label}>
                            <div className="text-[12px] text-[#6B7280]">
                              {line.label}
                            </div>
                            <p
                              className={`font-bold tracking-tight text-[#111827] tabular-nums ${
                                line.primary
                                  ? 'text-[22px]'
                                  : 'text-[15px] text-[#374151]'
                              }`}
                            >
                              {line.amountLabel}
                            </p>
                          </li>
                        ),
                      )}
                    </ul>
                  </div>
                  <div className="p-4">
                    <div className="text-[12px] font-semibold text-[#4B5563]">
                      希望時期
                    </div>
                    <p className="mt-1 text-[15px] leading-snug font-bold text-[#111827] [word-break:keep-all]">
                      {result.timelineLabel ??
                        result.closestAreaLabel ??
                        'ヒアリング後にご提案'}
                    </p>
                  </div>
                </div>

                <div className="space-y-2.5 rounded-xl border border-[#E5E7EB] bg-white p-4">
                  <div className="text-[12px] font-bold text-[#374151]">
                    ご選択いただいた条件
                  </div>
                  <dl className="space-y-1.5 text-[13px]">
                    {rootChoice || track ? (
                      <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-3">
                        <dt className="shrink-0 text-[#6B7280] sm:w-24">ご相談内容</dt>
                        <dd className="font-semibold text-[#111827] [word-break:keep-all]">
                          {rootChoice?.label ??
                            ROOT_CHOICES.find((c) => c.track === track)?.label}
                        </dd>
                      </div>
                    ) : null}
                    {result.situationLabel ? (
                      <div className="flex flex-col gap-0.5 border-t border-[#F3F4F6] pt-1.5 sm:flex-row sm:gap-3">
                        <dt className="shrink-0 text-[#6B7280] sm:w-24">状況</dt>
                        <dd className="font-semibold text-[#111827] [word-break:keep-all]">
                          {result.situationLabel}
                        </dd>
                      </div>
                    ) : null}
                    {result.timelineLabel ? (
                      <div className="flex flex-col gap-0.5 border-t border-[#F3F4F6] pt-1.5 sm:flex-row sm:gap-3">
                        <dt className="shrink-0 text-[#6B7280] sm:w-24">時期</dt>
                        <dd className="font-semibold text-[#111827] [word-break:keep-all]">
                          {result.timelineLabel}
                        </dd>
                      </div>
                    ) : null}
                    {result.closestAreaLabel ? (
                      <div className="flex flex-col gap-0.5 border-t border-[#F3F4F6] pt-1.5 sm:flex-row sm:gap-3">
                        <dt className="shrink-0 text-[#6B7280] sm:w-24">領域</dt>
                        <dd className="font-semibold text-[#111827] [word-break:keep-all]">
                          {result.closestAreaLabel}
                        </dd>
                      </div>
                    ) : null}
                  </dl>
                </div>

                <div className="space-y-1.5 rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] p-4">
                  <div className="text-[12.5px] font-bold text-[#1E40AF]">
                    おすすめの進め方
                  </div>
                  <p className="text-[13px] leading-[1.7] text-[#111827] [word-break:keep-all]">
                    <span className="block font-semibold">{result.directionTitle}</span>
                    {result.directionBody}
                  </p>
                </div>

                {attachError ? (
                  <p className="text-sm text-red-700" role="alert">
                    {attachError}
                  </p>
                ) : null}
              </div>
            ) : null}
          </div>

          <footer className="shrink-0 border-t border-[#E5E7EB] bg-[#F9FAFB] px-4 py-3 sm:px-6 sm:py-4">
            {phase.kind === 'root' ? (
              <div className="space-y-2">
                <button
                  type="button"
                  disabled={!selectedRootId}
                  className="h-11 w-full cursor-pointer rounded-xl bg-[#1D4ED8] text-[14.5px] font-bold text-white transition-colors hover:bg-[#1E40AF] disabled:cursor-not-allowed disabled:opacity-50"
                  onClick={advanceFromRoot}
                >
                  次へ進む（残り{remainingAfterRoot}ステップ）
                </button>
                <p className="text-center text-[12px] text-[#6B7280]">
                  登録不要・その場で目安をお出しします。
                </p>
              </div>
            ) : null}

            {phase.kind === 'step' ? (
              <div className="grid grid-cols-12 gap-2.5">
                <button
                  type="button"
                  className="col-span-4 h-11 cursor-pointer rounded-xl border border-[#D1D5DB] bg-white text-[14px] font-semibold text-[#374151] transition-colors hover:bg-[#F3F4F6]"
                  onClick={goBack}
                >
                  戻る
                </button>
                <button
                  type="button"
                  disabled={!pendingChoiceId}
                  className="col-span-8 h-11 cursor-pointer rounded-xl bg-[#1D4ED8] text-[14.5px] font-bold text-white transition-colors hover:bg-[#1E40AF] disabled:cursor-not-allowed disabled:opacity-50"
                  onClick={advanceFromStep}
                >
                  {phase.index >= steps.length - 1
                    ? '概算の目安を見る'
                    : '次へ進む'}
                </button>
              </div>
            ) : null}

            {phase.kind === 'result' ? (
              <div className="space-y-2.5">
                <button
                  type="button"
                  disabled={attaching}
                  className="h-11 w-full cursor-pointer rounded-xl bg-[#1D4ED8] text-[14.5px] font-bold text-white transition-colors hover:bg-[#1E40AF] disabled:opacity-60"
                  onClick={attachToContact}
                >
                  {attaching ? 'PDFを作成中…' : '結果を添付する'}
                </button>
                <button
                  type="button"
                  className="h-10 w-full cursor-pointer rounded-xl border border-[#D1D5DB] bg-white text-[13.5px] font-semibold text-[#374151] transition-colors hover:bg-[#F3F4F6]"
                  onClick={resetWizard}
                >
                  最初からやり直す
                </button>
              </div>
            ) : null}
          </footer>
        </DialogPanel>
      </div>
    </Dialog>
  )
}