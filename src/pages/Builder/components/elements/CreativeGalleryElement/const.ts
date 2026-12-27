import { GalleryHorizontal, Image, Play, type LucideIcon } from 'lucide-react'
import type { CreativeFormat } from '@/pages/Builder/sampleData/types'
import type { GroupBy } from '@/pages/Builder/types'

/** The splits that have something to show as a picture. */
export const GALLERY_SPLITS: GroupBy[] = ['creative', 'post']

export const FORMATS: Record<CreativeFormat, { label: string; Icon: LucideIcon }> = {
  image: { label: 'Image', Icon: Image },
  video: { label: 'Video', Icon: Play },
  carousel: { label: 'Carousel', Icon: GalleryHorizontal },
}
