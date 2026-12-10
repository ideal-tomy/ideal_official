import { EXTERNAL_DEMO_URLS } from '@/data/demo-first/portfolio'
import {
  getTopFeaturedDemos,
  type TopFeaturedDemo,
  type TopFeaturedDemoId,
} from '@/data/demo-first/top-featured-demos'

export type DemoIntroId = TopFeaturedDemoId | 'shift' | 'field-dandori' | 'disaster-facilities'
export type DemoIntro = Omit<TopFeaturedDemo, 'id'> & { id: DemoIntroId }

export const demoIntros: readonly DemoIntro[] = [
  ...getTopFeaturedDemos(),
  {
    id: 'shift',
    category: '飲食・食品',
    cardTitle: ['希望から', 'シフト案をつくる'],
    plain: '希望からシフト案をつくる',
    cardImage: '/images/demos/shift/01.jpg',
    tryHref: EXTERNAL_DEMO_URLS.shift,
  },
  {
    id: 'field-dandori',
    category: '建設・現場',
    cardTitle: ['電気工事の', '段取りを組む'],
    plain: '電気工事の段取りを組む',
    cardImage: '/images/demos/field-dandori/02.jpg',
    tryHref: EXTERNAL_DEMO_URLS.fieldDandori,
  },
  {
    id: 'disaster-facilities',
    category: '自治体・地域',
    cardTitle: ['防災施設コンソール'],
    plain: '防災施設コンソール',
    cardImage: '/images/demos/disaster-facilities/01.jpg',
    tryHref: EXTERNAL_DEMO_URLS.disasterFacilities,
  },
]

export function getDemoIntro(id: string): DemoIntro | undefined {
  return demoIntros.find((demo) => demo.id === id)
}
