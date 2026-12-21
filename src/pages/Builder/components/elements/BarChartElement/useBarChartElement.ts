import type { ElementProps } from '@/pages/Builder/components/elements/types'
import type { BarView } from '@/pages/Builder/components/elements/BarChartElement/types'
import type { ElementItem } from '@/pages/Builder/types'

/** Bars are sized relative to the largest value. Edits go back through `onChange`. */
export const useBarChartElement = ({ content, onChange }: ElementProps) => {
  const max = Math.max(...content.items.map((item) => item.value), 1)

  const bars: BarView[] = content.items.map((item) => ({
    id: item.id,
    label: item.label,
    value: item.value.toLocaleString('en-US'),
    width: `${Math.max(1, Math.round((item.value / max) * 100))}%`,
  }))

  const updateItem = (id: string, patch: Partial<ElementItem>, field: string) =>
    onChange?.({ ...content, items: content.items.map((item) => (item.id === id ? { ...item, ...patch } : item)) }, field)

  return {
    bars,
    items: content.items,
    isEmpty: content.items.length === 0,
    changeLabel: (id: string, label: string) => updateItem(id, { label }, `item:${id}:label`),
    changeValue: (id: string, raw: string) => updateItem(id, { value: Math.max(0, Number(raw) || 0) }, `item:${id}:value`),
    removeItem: (id: string) => onChange?.({ ...content, items: content.items.filter((item) => item.id !== id) }),
    addItem: () =>
      onChange?.({ ...content, items: [...content.items, { id: crypto.randomUUID(), label: 'New bar', value: 0 }] }),
  }
}
