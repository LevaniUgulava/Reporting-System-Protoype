import { Badge } from '@/components/Badge/Badge'
import { Icon } from '@/components/Icon/Icon'
import { TAG_BASE, TAG_OFF, TAG_ON } from '@/pages/Builder/components/elements/PlatformTags/const'
import type { PlatformTagsProps } from '@/pages/Builder/components/elements/PlatformTags/types'
import { usePlatformTags } from '@/pages/Builder/components/elements/PlatformTags/usePlatformTags'
import { cn } from '@/utils/cn'

/** Platforms of one element. The team picks them in edit mode; the client sees them as tags, unless they are hidden. */
export const PlatformTags = (props: PlatformTagsProps) => {
  const { isAll, isVisible, tags, selectAll, toggleVisibility } = usePlatformTags(props)

  if (!props.isEdit) {
    if (isAll || !isVisible) return null
    return (
      <div role="group" aria-label="Platforms" className="flex flex-wrap gap-1.5">
        {tags.filter((tag) => tag.isOn).map((tag) => (
          <Badge key={tag.platform}>{tag.label}</Badge>
        ))}
      </div>
    )
  }

  return (
    <div role="group" aria-label="Platforms" className="flex flex-wrap items-center gap-1.5">
      <button type="button" aria-pressed={isAll} onClick={selectAll} className={cn(TAG_BASE, isAll ? TAG_ON : TAG_OFF)}>
        All
      </button>
      {tags.map((tag) => (
        <button
          key={tag.platform}
          type="button"
          aria-pressed={tag.isOn}
          onClick={tag.toggle}
          className={cn(TAG_BASE, tag.isOn ? TAG_ON : TAG_OFF)}
        >
          {tag.label}
        </button>
      ))}
      {!isAll && (
        <button
          type="button"
          aria-pressed={isVisible}
          onClick={toggleVisibility}
          className="flex min-h-7 items-center gap-1.5 bg-transparent px-1 text-xs font-bold text-gray-700 hover:text-ink"
        >
          <Icon name={isVisible ? 'eye' : 'eyeOff'} size={14} />
          {isVisible ? 'Tags visible to client' : 'Tags hidden from client'}
        </button>
      )}
    </div>
  )
}
