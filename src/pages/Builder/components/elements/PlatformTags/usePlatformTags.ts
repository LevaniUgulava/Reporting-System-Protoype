import { ALL } from '@/pages/Builder/components/elements/PlatformTags/const'
import type { PlatformTagsProps } from '@/pages/Builder/components/elements/PlatformTags/types'
import { getFilterTexts } from '@/pages/Builder/components/FilterEditor/utils'
import { PLATFORM_LABELS } from '@/pages/Builder/const'
import type { Platform } from '@/pages/Builder/types'

const PLATFORMS: Platform[] = ['facebook', 'instagram', 'google_ads']

/** The platforms one element shows, and whether the client sees them as tags. */
export const usePlatformTags = ({ element, onChange }: PlatformTagsProps) => {
  const { platforms, isPlatformsVisible } = element
  const isAll = platforms.length === 0
  const filterTexts = getFilterTexts(element.filters)

  return {
    /** Something for the client to see: platforms or filters. */
    hasTags: !isAll || filterTexts.length > 0,
    filterTexts,
    isVisible: isPlatformsVisible,
    options: [{ value: ALL, label: 'All' }, ...PLATFORMS.map((platform) => ({ value: platform, label: PLATFORM_LABELS[platform] }))],
    selected: isAll ? [ALL] : platforms,
    selectedLabels: PLATFORMS.filter((platform) => platforms.includes(platform)).map((platform) => PLATFORM_LABELS[platform]),
    /** "All" clears the platforms, and turning the last platform off means all again. */
    handleChange: (values: string[]) => {
      const isAllClicked = isAll ? !values.includes(ALL) : values.includes(ALL)
      const next = isAllClicked ? [] : PLATFORMS.filter((platform) => values.includes(platform))
      if (next.join() !== platforms.join()) onChange?.({ ...element, platforms: next })
    },
    toggleVisibility: () => onChange?.({ ...element, isPlatformsVisible: !isPlatformsVisible }),
  }
}
