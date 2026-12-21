import { Link } from 'react-router-dom'
import { Icon } from '@/components/Icon/Icon'
import type { ModuleLinksProps } from '@/pages/Builder/components/preview/ModuleLinks/types'

/** The landing page's module list. Each row opens that module in the preview. */
export const ModuleLinks = ({ items }: ModuleLinksProps) => (
  <section aria-labelledby="module-links-title" className="flex flex-col gap-3">
    <div className="flex items-baseline justify-between gap-2">
      <h2 id="module-links-title" className="m-0 text-lg font-extrabold text-black">
        In this report
      </h2>
      <span className="font-mono text-xs font-bold text-gray-600">
        {items.length} {items.length === 1 ? 'module' : 'modules'}
      </span>
    </div>

    {items.length === 0 ? (
      <div className="flex flex-col gap-1 rounded-[20px] border-2 border-dashed border-gray-300 p-[18px] text-center">
        <span className="text-[15px] font-extrabold text-black">No modules yet</span>
        <span className="text-[13px] text-gray-700">Choose modules in the workspace. They appear here in order.</span>
      </div>
    ) : (
      <ol className="m-0 grid list-none grid-cols-1 gap-2.5 p-0 @2xl:grid-cols-2 @2xl:gap-3">
        {items.map((item) => (
          <li key={item.key}>
            <Link
              to={item.to}
              className="group flex h-full items-center gap-3.5 rounded-[20px] border border-border bg-white p-4 text-ink transition-colors hover:border-black hover:text-ink"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-black font-mono text-sm font-bold text-white transition-colors group-hover:bg-red">
                {String(item.position).padStart(2, '0')}
              </span>
              <span className="flex min-w-0 grow flex-col gap-0.5">
                <span className="text-base leading-snug font-extrabold text-black">{item.name}</span>
                <span className="text-[13px] leading-snug text-gray-700">{item.question}</span>
                <span className="font-mono text-[11px] font-bold tracking-[0.06em] text-gray-500 uppercase">
                  {item.elementCount} {item.elementCount === 1 ? 'element' : 'elements'}
                </span>
              </span>
              <span className="shrink-0 text-gray-500 transition-colors group-hover:text-black">
                <Icon name="chevronRight" />
              </span>
            </Link>
          </li>
        ))}
      </ol>
    )}
  </section>
)
