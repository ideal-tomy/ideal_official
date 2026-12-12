/**
 * ideal 公式サイト お問い合わせ受信 Webhook（Google Apps Script）
 *
 * デプロイ手順:
 * 1. 下の TO_EMAIL を受信先の Gmail アドレスに書き換える
 * 2. 必要に応じてプロジェクトのスクリプトプロパティに CONTACT_WEBHOOK_SECRET を設定する
 * 3. 「デプロイ」→「新しいデプロイ」→「ウェブアプリ」で公開し、URL を Vercel の CONTACT_WEBHOOK_URL に設定する
 */

const TO_EMAIL = 'your-address@example.com'
const MAIL_SUBJECT = '[idealお問い合わせ]'
const MAX_PDF_BYTES = 400000

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON,
  )
}

function isPdfBytes(bytes) {
  if (!bytes || bytes.length < 5 || bytes.length > MAX_PDF_BYTES) {
    return false
  }
  // %PDF- = [0x25, 0x50, 0x44, 0x46, 0x2D]
  return (
    bytes[0] === 0x25 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x44 &&
    bytes[3] === 0x46 &&
    bytes[4] === 0x2d
  )
}

function buildPdfAttachments(rawAttachments) {
  if (!Array.isArray(rawAttachments)) return []
  const blobs = []
  for (let i = 0; i < rawAttachments.length; i += 1) {
    const item = rawAttachments[i]
    if (!item || typeof item !== 'object') continue
    if (item.mimeType !== 'application/pdf') continue
    if (typeof item.filename !== 'string' || !item.filename.toLowerCase().endsWith('.pdf')) {
      continue
    }
    if (typeof item.contentBase64 !== 'string' || !item.contentBase64) continue

    const bytes = Utilities.base64Decode(item.contentBase64)
    if (!isPdfBytes(bytes)) continue

    blobs.push(Utilities.newBlob(bytes, 'application/pdf', item.filename))
  }
  return blobs
}

function buildMailBody(data, attachedCount) {
  const lines = [
    '公式サイトからお問い合わせが届きました。',
    '',
    `お名前: ${data.name || ''}`,
    `メール: ${data.email || ''}`,
  ]
  if (data.company) lines.push(`会社名: ${data.company}`)
  if (data.intent) lines.push(`経由(intent): ${data.intent}`)
  if (data.service) lines.push(`相談種別(service): ${data.service}`)
  if (data.caseSlug) lines.push(`事例(caseSlug): ${data.caseSlug}`)
  if (data.submittedAt) lines.push(`送信日時: ${data.submittedAt}`)
  if (attachedCount > 0) lines.push(`添付PDF: ${attachedCount}件`)
  lines.push('', '--- お問い合わせ内容 ---', String(data.message || ''))
  return lines.join('\n')
}

function verifySecretIfConfigured(e) {
  const expected = PropertiesService.getScriptProperties().getProperty('CONTACT_WEBHOOK_SECRET')
  if (!expected) return true
  const authHeader =
    (e && e.headers && (e.headers.Authorization || e.headers.authorization)) || ''
  return authHeader === `Bearer ${expected}`
}

function doPost(e) {
  try {
    if (!verifySecretIfConfigured(e)) {
      return jsonResponse({ ok: false, error: 'unauthorized' })
    }

    const rawBody = e && e.postData && e.postData.contents
    if (!rawBody) {
      return jsonResponse({ ok: false, error: 'empty_body' })
    }

    const data = JSON.parse(rawBody)
    const blobs = buildPdfAttachments(data.attachments)
    const body = buildMailBody(data, blobs.length)

    const options = {
      replyTo: data.email || undefined,
    }
    if (blobs.length > 0) {
      options.attachments = blobs
    }

    GmailApp.sendEmail(TO_EMAIL, MAIL_SUBJECT, body, options)
    return jsonResponse({ ok: true, attached: blobs.length })
  } catch (err) {
    return jsonResponse({ ok: false, error: 'send_failed' })
  }
}
