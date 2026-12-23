import { useState } from 'react'
import type { DetailChangeHandler, ElementProps } from '@/pages/Builder/components/elements/types'
import { createDetail, moveItem } from '@/pages/Builder/store/utils'
import type { ElementDetail, MetricKey } from '@/pages/Builder/types'

const getOrder = (details: ElementDetail[]) => details.map((detail) => detail.id).join()

/** The details of one element (KPI cards, table columns): edit, add, remove, reorder. Every change is saved through `onChange`. */
export const useDetails = ({ element, onChange }: ElementProps) => {
  /** While dragging, the new order lives here. It is saved once, on drop, as one undo step. */
  const [drag, setDrag] = useState<{ id: string; details: ElementDetail[] } | null>(null)

  const details = drag?.details ?? element.details

  const updateDetail: DetailChangeHandler = (id, patch, field) =>
    onChange?.({ ...element, details: details.map((detail) => (detail.id === id ? { ...detail, ...patch } : detail)) }, field)

  const removeDetail = (id: string) =>
    onChange?.({ ...element, details: details.filter((detail) => detail.id !== id) })

  /** Adds a detail with the first of `metricKeys` not used yet. */
  const addDetail = (metricKeys: MetricKey[]) => {
    const used = new Set(details.map((detail) => detail.metricKey))
    const metricKey = metricKeys.find((key) => !used.has(key)) ?? metricKeys[0]
    onChange?.({ ...element, details: [...details, createDetail(metricKey)] })
  }

  const startDrag = (id: string) => setDrag({ id, details: element.details })

  const dragOver = (targetId: string) => {
    if (!drag || drag.id === targetId) return
    const next = moveItem(drag.details, (detail) => detail.id, drag.id, targetId)
    if (next) setDrag({ ...drag, details: next })
  }

  const endDrag = () => {
    if (!drag) return
    if (getOrder(drag.details) !== getOrder(element.details)) onChange?.({ ...element, details: drag.details })
    setDrag(null)
  }

  return { details, draggingId: drag?.id ?? null, updateDetail, removeDetail, addDetail, startDrag, dragOver, endDrag }
}
