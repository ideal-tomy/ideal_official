import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import fontkit from '@pdf-lib/fontkit'
import { PDFDocument, rgb } from 'pdf-lib'
import type { ConciergeResult } from '@/lib/concierge/build-result'
import { buildConciergeResult } from '@/lib/concierge/build-result'
import { formatPricingLineRange } from '@/lib/concierge/estimate'
import type { FlowAnswer, IdealTrack } from '@/lib/concierge/ideal-flow'
import { getRootChoiceForTrack } from '@/lib/concierge/ideal-flow'
import { ESTIMATE_DISCLAIMER } from '@/lib/concierge/pricing-rules'

const MAX_PDF_BYTES = 400_000

let cachedFontBytes: Uint8Array | null = null

function loadJapaneseFontBytes(): Uint8Array {
  if (cachedFontBytes) return cachedFontBytes
  const fontPath = join(
    process.cwd(),
    'node_modules',
    '@fontsource',
    'noto-sans-jp',
    'files',
    'noto-sans-jp-0-400-normal.woff',
  )
  cachedFontBytes = new Uint8Array(readFileSync(fontPath))
  return cachedFontBytes
}

function wrapLines(text: string, maxChars: number): string[] {
  const lines: string[] = []
  let current = ''
  for (const char of text) {
    if (char === '\n') {
      if (current) lines.push(current)
      current = ''
      continue
    }
    current += char
    if (current.length >= maxChars) {
      lines.push(current)
      current = ''
    }
  }
  if (current) lines.push(current)
  return lines
}

function pdfLines(
  body: string[],
  fontSize: number,
): { text: string; size: number; bold?: boolean }[] {
  const out: { text: string; size: number; bold?: boolean }[] = []
  for (const block of body) {
    if (block.startsWith('## ')) {
      out.push({ text: block.slice(3), size: fontSize + 2, bold: true })
      continue
    }
    if (block === '') {
      out.push({ text: ' ', size: fontSize })
      continue
    }
    for (const line of wrapLines(block, 28)) {
      out.push({ text: line, size: fontSize })
    }
  }
  return out
}

function buildEstimatePdfDocumentLines(
  track: IdealTrack,
  answers: FlowAnswer[],
  result: ConciergeResult,
): string[] {
  const root = getRootChoiceForTrack(track)
  return [
    'ideal 概算見積もり（参考）',
    `作成: ${new Date().toLocaleString('ja-JP', { timeZone: 'Asia/Tokyo' })}`,
    '',
    '## ご相談の選択',
    root ? `種別: ${root.label}` : '',
    ...answers.map((a) => `${a.stepId}: ${a.label}`),
    '',
    '## おすすめの方向性',
    result.directionTitle,
    result.directionBody,
    '',
    '## 概算費用（参考）',
    result.estimate.rangeLabel,
    ...result.estimate.lines.map(
      (line) => `・${line.label}: ${formatPricingLineRange(line)}`,
    ),
    '',
    ESTIMATE_DISCLAIMER,
  ].filter((line) => line !== '')
}

export function estimatePdfFilename(): string {
  const d = new Date()
  const ymd = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`
  return `ideal-概算見積-${ymd}.pdf`
}

export async function buildEstimatePdfBytes(
  track: IdealTrack,
  answers: FlowAnswer[],
): Promise<Uint8Array> {
  const result = buildConciergeResult(track, answers)
  const body = buildEstimatePdfDocumentLines(track, answers, result)
  const doc = await PDFDocument.create()
  doc.registerFontkit(fontkit)
  const font = await doc.embedFont(loadJapaneseFontBytes())

  const margin = 48
  const pageWidth = 595
  const pageHeight = 842
  let page = doc.addPage([pageWidth, pageHeight])
  let y = pageHeight - margin

  const draw = (text: string, size: number) => {
    if (y < margin + size) {
      page = doc.addPage([pageWidth, pageHeight])
      y = pageHeight - margin
    }
    page.drawText(text, {
      x: margin,
      y: y - size,
      size,
      font,
      color: rgb(0.12, 0.14, 0.18),
      maxWidth: pageWidth - margin * 2,
    })
    y -= size + 6
  }

  for (const segment of pdfLines(body, 10)) {
    draw(segment.text, segment.size)
  }

  const bytes = await doc.save()
  if (bytes.byteLength > MAX_PDF_BYTES) {
    throw new Error('estimate_pdf_too_large')
  }
  return bytes
}