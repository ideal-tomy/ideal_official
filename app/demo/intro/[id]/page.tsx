import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { DemoIntroPage } from '@/components/demo-intro/DemoIntroPage'
import { demosPageCards, demosPageCardHref } from '@/data/demo-first/demos-page'
import { demoIntros, getDemoIntro } from '@/data/demo-intro/demos'
import { DEMO_INTRO_STORIES } from '@/data/demo-intro/stories'

type PageProps = {
  params: Promise<{ id: string }>
}

export const dynamicParams = false

export function generateStaticParams() {
  return demoIntros.map((demo) => ({ id: demo.id }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params
  const demo = getDemoIntro(id)
  if (!demo) return {}
  const story = DEMO_INTRO_STORIES[demo.id]
  const title = `${demo.plain}｜ideal`
  const description = story.intro.join('')
  return {
    title,
    description,
    openGraph: {
      url: './',
      title,
      description,
      images: [{ url: story.heroImage.src }],
    },
  }
}

export default async function DemoIntroRoute({ params }: PageProps) {
  const { id } = await params
  const demo = getDemoIntro(id)
  if (!demo) notFound()
  const story = DEMO_INTRO_STORIES[demo.id]
  const related = story.related.map(getDemoIntro).filter((item) => item !== undefined)
  const backHref = demosPageCards.some((card) => card.id === id) ? demosPageCardHref(id) : '/demos'

  return <DemoIntroPage demo={demo} story={story} related={related} backHref={backHref} />
}
