import type { ElementProps } from '@/pages/Builder/components/elements/types'
import { usePlaceholderElement } from '@/pages/Builder/components/elements/PlaceholderElement/usePlaceholderElement'

/** Stand-in for element types that have no component yet. */
export const PlaceholderElement = ({ template }: ElementProps) => {
  const { typeLabel } = usePlaceholderElement(template)

  return (
    <div className="flex min-h-28 flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 px-4 text-center">
      <span className="font-mono text-xs font-bold tracking-[0.08em] text-gray-600 uppercase">{typeLabel}</span>
      <span className="text-[13px] text-gray-500">Not built yet</span>
    </div>
  )
}
