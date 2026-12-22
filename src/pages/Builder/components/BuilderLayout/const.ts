import type { PreviewDevice } from '@/pages/Builder/types'

/** Builder columns in the template step: the preview gets the wide column in desktop mode. */
export const BUILDER_GRID: Record<PreviewDevice, string> = {
  phone: 'xl:grid-cols-[minmax(0,1fr)_420px]',
  desktop: 'xl:grid-cols-[minmax(320px,0.75fr)_minmax(0,1.5fr)]',
}
