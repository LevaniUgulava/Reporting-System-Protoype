import type { PreviewDevice } from '@/pages/Builder/types'

/** Left column (workspace or chat) and preview. The same in both steps, so nothing moves on Next. */
export const BUILDER_GRID: Record<PreviewDevice, string> = {
  phone: 'xl:grid-cols-[minmax(0,1fr)_420px]',
  desktop: 'xl:grid-cols-[minmax(320px,0.75fr)_minmax(0,1.5fr)]',
}

