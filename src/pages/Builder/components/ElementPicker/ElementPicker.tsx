import type { ElementPickerProps } from '@/pages/Builder/components/ElementPicker/types'

export const ElementPicker = ({ module, onToggle }: ElementPickerProps) => (
  <section aria-labelledby="element-picker-title" className="flex flex-col gap-3 rounded-2xl border-2 border-black bg-white p-4">
    <div className="flex flex-col gap-0.5">
      <h2 id="element-picker-title" className="m-0 text-[15px] font-extrabold text-black">
        3. Elements of {module.position}. {module.name}
      </h2>
      <span className="text-[13px] text-gray-700">Untick an element to leave it out of this module.</span>
    </div>
    <ul className="m-0 flex list-none flex-col gap-1 p-0">
      {module.choices.map((choice) => (
        <li key={choice.key}>
          <label className="flex min-h-11 cursor-pointer items-center gap-3 rounded-xl px-2 hover:bg-gray-50">
            <input
              type="checkbox"
              checked={choice.checked}
              onChange={() => onToggle(module.key, choice.key)}
              className="size-[18px] shrink-0 accent-red"
            />
            <span className="flex flex-wrap items-baseline gap-x-2">
              <span className="text-sm font-semibold text-ink">{choice.title}</span>
              <span className="font-mono text-[11px] font-bold tracking-[0.06em] text-gray-500 uppercase">
                {choice.typeLabel}
              </span>
            </span>
          </label>
        </li>
      ))}
    </ul>
  </section>
)
