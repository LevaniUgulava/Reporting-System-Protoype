import { Eye, EyeOff } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import type { PlatformTagsProps } from '@/pages/Builder/components/elements/PlatformTags/types'
import { usePlatformTags } from '@/pages/Builder/components/elements/PlatformTags/usePlatformTags'

/** Platforms of one element. The team picks them in edit mode; the client sees them and the element's filters as tags, unless they are hidden. */
export const PlatformTags = (props: PlatformTagsProps) => {
  const { hasTags, filterTexts, isVisible, options, selected, selectedLabels, handleChange, toggleVisibility } = usePlatformTags(props)

  if (!props.isEdit) {
    if (!hasTags || !isVisible) return null
    return (
      <div role="group" aria-label="Filtered data" className="flex flex-wrap gap-1.5">
        {[...selectedLabels, ...filterTexts].map((label) => (
          <Badge key={label} variant="outline">
            {label}
          </Badge>
        ))}
      </div>
    )
  }

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <ToggleGroup
        type="multiple"
        variant="outline"
        size="sm"
        spacing={1}
        aria-label="Platforms"
        value={selected}
        onValueChange={handleChange}
        className="flex-wrap"
      >
        {options.map((option) => (
          <ToggleGroupItem
            key={option.value}
            value={option.value}
            className="h-7 px-2.5 text-xs shadow-none data-[state=on]:border-primary data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
          >
            {option.label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      {hasTags && (
        <Button type="button" variant="ghost" size="xs" aria-pressed={isVisible} onClick={toggleVisibility} className="h-7">
          {isVisible ? <Eye /> : <EyeOff />}
          {isVisible ? 'Tags visible to client' : 'Tags hidden from client'}
        </Button>
      )}
    </div>
  )
}
