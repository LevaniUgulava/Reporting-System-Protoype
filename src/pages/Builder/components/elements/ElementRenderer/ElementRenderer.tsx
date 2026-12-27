import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { PURPOSE_INPUT, TITLE_INPUT } from '@/pages/Builder/components/elements/ElementRenderer/const'
import { PlatformTags } from '@/pages/Builder/components/elements/PlatformTags/PlatformTags'
import { FilterEditor } from '@/pages/Builder/components/FilterEditor/FilterEditor'
import { ELEMENT_FILTER_FIELDS } from '@/pages/Builder/components/FilterEditor/const'
import type { ElementRendererProps } from '@/pages/Builder/components/elements/ElementRenderer/types'
import { useElementRenderer } from '@/pages/Builder/components/elements/ElementRenderer/useElementRenderer'

/**
 * Draws any element through the element mapper, inside a hosted-report section.
 * View mode (default): title, purpose and the element, read-only.
 * Edit mode: title and purpose become inputs, and the element gets its own edit controls.
 */
export const ElementRenderer = (props: ElementRendererProps) => {
  const { element, comparedWith, isEdit = false, onChange } = props
  const { Element, data, typeLabel, hasNumbers, handleTitleChange, handlePurposeChange, changeFilters } = useElementRenderer(props)

  return (
    <section>
      <Card className="gap-3 py-4.5">
        {isEdit ? (
          <CardHeader className="gap-1 px-2.5">
            <span className="px-2 font-mono text-[11px] font-bold tracking-[0.06em] text-muted-foreground uppercase">{typeLabel}</span>
            <Input aria-label="Element name" value={element.title} onChange={handleTitleChange} className={TITLE_INPUT} />
            <Input
              aria-label="Element purpose"
              value={element.purpose}
              onChange={handlePurposeChange}
              placeholder="Purpose: what this element shows"
              className={PURPOSE_INPUT}
            />
          </CardHeader>
        ) : (
          <CardHeader className="gap-1 px-4.5">
            <CardTitle className="text-lg leading-snug font-extrabold">
              <h2>{element.title}</h2>
            </CardTitle>
            {element.purpose && <CardDescription className="text-[13px]">{element.purpose}</CardDescription>}
          </CardHeader>
        )}
        <CardContent className="flex flex-col gap-3 px-4.5">
          {hasNumbers && <PlatformTags element={element} isEdit={isEdit} onChange={onChange} />}
          {hasNumbers && isEdit && <FilterEditor filters={element.filters} fields={ELEMENT_FILTER_FIELDS} onChange={changeFilters} />}
          <Element element={element} data={data} comparedWith={comparedWith} isEdit={isEdit} onChange={onChange} />
        </CardContent>
      </Card>
    </section>
  )
}
