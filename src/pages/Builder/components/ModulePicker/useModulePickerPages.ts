import { useState } from 'react'
import { MODULES_PER_PAGE } from '@/pages/Builder/components/ModulePicker/const'
import type { ModulePickerItem } from '@/pages/Builder/components/ModulePicker/types'

/** Shows the modules a few at a time. The page is only for looking: picked modules stay picked on every page. */
export const useModulePickerPages = (items: ModulePickerItem[]) => {
  const [page, setPage] = useState(0)
  const pageCount = Math.ceil(items.length / MODULES_PER_PAGE)
  const start = page * MODULES_PER_PAGE
  const pageItems = items.slice(start, start + MODULES_PER_PAGE)

  return {
    pageItems,
    hasPages: pageCount > 1,
    rangeText: `${start + 1}–${start + pageItems.length} of ${items.length}`,
    pickedText: `${items.filter((item) => item.position !== null).length} picked`,
    pages: Array.from({ length: pageCount }, (_, index) => ({ number: index + 1, isCurrent: index === page, open: () => setPage(index) })),
    openPrevious: page > 0 ? () => setPage(page - 1) : undefined,
    openNext: page < pageCount - 1 ? () => setPage(page + 1) : undefined,
  }
}
