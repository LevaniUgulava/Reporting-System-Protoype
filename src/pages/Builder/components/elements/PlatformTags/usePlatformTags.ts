import type { PlatformTagsProps } from '@/pages/Builder/components/elements/PlatformTags/types'
import { PLATFORM_LABELS } from '@/pages/Builder/const'
import type { Platform } from '@/pages/Builder/types'

const PLATFORMS: Platform[] = ['facebook', 'instagram', 'google_ads']

/** The platforms one element shows, and whether the client sees them as tags. */
export const usePlatformTags = ({ element, onChange }: PlatformTagsProps) => {
  const { platforms, isPlatformsVisible } = element
  const setPlatforms = (next: Platform[]) => onChange?.({ ...element, platforms: next })

  return {
    isAll: platforms.length === 0,
    isVisible: isPlatformsVisible,
    tags: PLATFORMS.map((platform) => ({
      platform,
      label: PLATFORM_LABELS[platform],
      isOn: platforms.includes(platform),
      toggle: () =>
        setPlatforms(platforms.includes(platform) ? platforms.filter((key) => key !== platform) : [...platforms, platform]),
    })),
    selectAll: () => setPlatforms([]),
    toggleVisibility: () => onChange?.({ ...element, isPlatformsVisible: !isPlatformsVisible }),
  }
}
