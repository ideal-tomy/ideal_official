const MAX_PDF_BYTES = 400_000

export function isValidPdfBase64(base64: string): boolean {
  if (!base64 || base64.length > 600_000) return false
  try {
    const buf = Buffer.from(base64, 'base64')
    if (buf.byteLength < 5 || buf.byteLength > MAX_PDF_BYTES) return false
    return buf.subarray(0, 5).toString('ascii') === '%PDF-'
  } catch {
    return false
  }
}