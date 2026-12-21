import { useElementRenderer } from '@/pages/Builder/components/elements/ElementRenderer/useElementRenderer'
import type { ElementRendererProps } from '@/pages/Builder/components/elements/ElementRenderer/types'

/** Draws any element through the element mapper, inside a hosted-report section. */
export const ElementRenderer = ({ element }: ElementRendererProps) => {
  const { Element, typeLabel } = useElementRenderer(element)

  return (
    <section className="flex flex-col gap-3 rounded-[20px] border border-border bg-white p-[18px]">
      <div className="flex flex-col gap-0.5">
        <h2 className="m-0 text-lg leading-snug font-extrabold text-black">{element.title}</h2>
        <span className="font-mono text-[11px] font-bold tracking-[0.06em] text-gray-500 uppercase">{typeLabel}</span>
      </div>
      <Element element={element} />
    </section>
  )
}
