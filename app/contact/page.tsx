import type { Metadata } from 'next'
import { ContactPageShell } from '@/components/contact/ContactPageShell'

const description = 'Webサイト・LP制作、業務ツール開発、AI活用のご相談を受け付けています。'

export const metadata: Metadata = {
  title: 'お問い合わせ | ideal',
  description,
  openGraph: {
    url: './',
    title: 'お問い合わせ | ideal',
    description,
  },
}

export default function ContactPage() {
  return <ContactPageShell />
}