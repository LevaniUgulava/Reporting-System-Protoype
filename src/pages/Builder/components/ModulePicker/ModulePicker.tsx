import { IconButton } from '@/components/IconButton/IconButton'
import {
  PAGE_BUTTON,
  PAGE_BUTTON_CURRENT,
  PAGE_BUTTON_IDLE,
  PICKER_ITEM_BASE,
  PICKER_ITEM_IDLE,
  PICKER_ITEM_PICKED,
} from '@/pages/Builder/components/ModulePicker/const'
import type { ModulePickerProps } from '@/pages/Builder/components/ModulePicker/types'
import { useModulePickerPages } from '@/pages/Builder/components/ModulePicker/useModulePickerPages'
import { cn } from '@/utils/cn'

export const ModulePicker = ({ items, onToggle }: ModulePickerProps) => {
  const { pageItems, hasPages, rangeText, pickedText, pages, openPrevious, openNext } = useModulePickerPages(items)

  return (
    <section aria-labelledby="module-picker-title" className="flex flex-col gap-3 rounded-2xl border border-border bg-white p-4">
      <div className="flex flex-col gap-0.5">
        <h2 id="module-picker-title" className="m-0 text-[15px] font-extrabold text-black">
          1. Choose modules
        </h2>
        <span className="text-[13px] text-gray-700">Click a module to add it to the report. Click it again to remove it.</span>
      </div>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 2xl:grid-cols-3">
        {pageItems.map((item) => (
          <button
            key={item.key}
            type="button"
            aria-pressed={item.position !== null}
            onClick={() => onToggle(item.key)}
            className={cn(PICKER_ITEM_BASE, item.position !== null ? PICKER_ITEM_PICKED : PICKER_ITEM_IDLE)}
          >
            <span className="flex items-center justify-between gap-2">
              <span className="text-[15px] font-extrabold text-black">{item.name}</span>
              {item.position !== null && (
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-red font-mono text-xs font-bold text-white">
                  {item.position}
                </span>
              )}
            </span>
            <span className="text-[13px] leading-snug text-gray-700">{item.question}</span>
          </button>
        ))}
      </div>
      {hasPages && (
        <nav aria-label="Module pages" className="flex flex-wrap items-center justify-between gap-2">
          <span aria-live="polite" className="text-[13px] text-gray-700">
            {rangeText} · {pickedText}
          </span>
          <div className="flex items-center gap-1">
            <IconButton icon="chevronLeft" label="Previous modules" size={32} iconSize={15} disabled={!openPrevious} onClick={openPrevious} />
            {pages.map((page) => (
              <button
                key={page.number}
                type="button"
                aria-label={`Page ${page.number}`}
                aria-current={page.isCurrent ? 'page' : undefined}
                onClick={page.open}
                className={cn(PAGE_BUTTON, page.isCurrent ? PAGE_BUTTON_CURRENT : PAGE_BUTTON_IDLE)}
              >
                {page.number}
              </button>
            ))}
            <IconButton icon="chevronRight" label="Next modules" size={32} iconSize={15} disabled={!openNext} onClick={openNext} />
          </div>
        </nav>
      )}
    </section>
  )
}
