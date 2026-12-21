import { PICKER_ITEM_BASE, PICKER_ITEM_IDLE, PICKER_ITEM_PICKED } from '@/pages/Builder/components/ModulePicker/const'
import type { ModulePickerProps } from '@/pages/Builder/components/ModulePicker/types'
import { cn } from '@/utils/cn'

export const ModulePicker = ({ items, onToggle }: ModulePickerProps) => (
  <section aria-labelledby="module-picker-title" className="flex flex-col gap-3 rounded-2xl border border-border bg-white p-4">
    <div className="flex flex-col gap-0.5">
      <h2 id="module-picker-title" className="m-0 text-[15px] font-extrabold text-black">
        1. Choose modules
      </h2>
      <span className="text-[13px] text-gray-700">Click a module to add it to the report. Click it again to remove it.</span>
    </div>
    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 2xl:grid-cols-3">
      {items.map((item) => (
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
  </section>
)
