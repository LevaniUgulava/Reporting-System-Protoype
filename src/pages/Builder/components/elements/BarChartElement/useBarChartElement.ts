import type { ElementProps } from '@/pages/Builder/components/elements/types'
import type { BarView } from '@/pages/Builder/components/elements/BarChartElement/types'
import type { BarItem } from '@/pages/Builder/types'

/** Bars are sized relative to the largest value. Edits go back through `onChange`. */
export const useBarChartElement = ({ element, onChange }: ElementProps) => {
  const max = Math.max(...element.bars.map((bar) => bar.value), 1)

  const barViews: BarView[] = element.bars.map((bar) => ({
    id: bar.id,
    label: bar.label,
    value: bar.value.toLocaleString('en-US'),
    width: `${Math.max(1, Math.round((bar.value / max) * 100))}%`,
  }))

  const updateBar = (id: string, patch: Partial<BarItem>, field: string) =>
    onChange?.({ ...element, bars: element.bars.map((bar) => (bar.id === id ? { ...bar, ...patch } : bar)) }, field)

  return {
    bars: element.bars,
    barViews,
    isEmpty: element.bars.length === 0,
    changeLabel: (id: string, label: string) => updateBar(id, { label }, `bar:${id}:label`),
    changeValue: (id: string, raw: string) => updateBar(id, { value: Math.max(0, Number(raw) || 0) }, `bar:${id}:value`),
    removeBar: (id: string) => onChange?.({ ...element, bars: element.bars.filter((bar) => bar.id !== id) }),
    addBar: () =>
      onChange?.({ ...element, bars: [...element.bars, { id: crypto.randomUUID(), label: 'New bar', value: 0 }] }),
  }
}
