import { PURPOSE_INPUT, TITLE_INPUT } from '@/pages/Builder/components/elements/ElementRenderer/const'
import { PlatformTags } from '@/pages/Builder/components/elements/PlatformTags/PlatformTags'
import type { ElementRendererProps } from '@/pages/Builder/components/elements/ElementRenderer/types'
import { useElementRenderer } from '@/pages/Builder/components/elements/ElementRenderer/useElementRenderer'

/**
 * Draws any element through the element mapper, inside a hosted-report section.
 * View mode (default): title, purpose and the element, read-only.
 * Edit mode: title and purpose become inputs, and the element gets its own edit controls.
 */
export const ElementRenderer = (props: ElementRendererProps) => {
  const { template, element, isEdit = false, onChange } = props
  const { Element, typeLabel, handleTitleChange, handlePurposeChange } = useElementRenderer(props)

  return (
    <section className="flex flex-col gap-3 rounded-[20px] border border-border bg-white p-[18px]">
      {isEdit ? (
        <div className="-mx-2 flex flex-col gap-1">
          <span className="px-2 font-mono text-[11px] font-bold tracking-[0.06em] text-gray-500 uppercase">{typeLabel}</span>
          <input aria-label="Element name" value={element.title} onChange={handleTitleChange} className={TITLE_INPUT} />
          <input
            aria-label="Element purpose"
            value={element.purpose}
            onChange={handlePurposeChange}
            placeholder="Purpose: what this element shows"
            className={PURPOSE_INPUT}
          />
        </div>
      ) : (
        <div className="flex flex-col gap-0.5">
          <h2 className="m-0 text-lg leading-snug font-extrabold text-black">{element.title}</h2>
          {element.purpose && <p className="m-0 text-[13px] text-gray-700">{element.purpose}</p>}
        </div>
      )}
      {template.metrics && <PlatformTags element={element} isEdit={isEdit} onChange={onChange} />}
      <Element template={template} element={element} isEdit={isEdit} onChange={onChange} />
    </section>
  )
}
