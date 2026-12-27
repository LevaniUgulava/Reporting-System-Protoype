import { Icon } from '@/components/Icon/Icon'
import { cn } from '@/utils/cn'
import type { PreviewPanelProps } from '@/pages/Builder/components/PreviewPanel/types'
import { ReportFilters } from '@/pages/Builder/components/ReportFilters/ReportFilters'
import { usePreviewPanel } from '@/pages/Builder/components/PreviewPanel/usePreviewPanel'

/** Phone or desktop frame showing the hosted report exactly as the client will see it. */
export const PreviewPanel = (props: PreviewPanelProps) => {
  const { onDeviceChange, children } = props
  const {
    scrollRef,
    showOpenChat,
    openChat,
    showClientToggle,
    showFilters,
    isClientView,
    toggleClientView,
    modeLabel,
    isDesktop,
    url,
    frameClassName,
    scrollClassName,
    options,
  } = usePreviewPanel(props)

  return (
    <aside aria-label="Report preview" className="flex min-w-0 flex-col gap-2 xl:sticky xl:top-6">
      <div className="flex items-center justify-between gap-2 px-1">
        <div className="flex items-baseline gap-2">
          <span className="text-[15px] font-extrabold text-black">Preview</span>
          <span className="font-mono text-[11px] font-bold tracking-[0.06em] text-gray-500 uppercase">{modeLabel}</span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {showOpenChat && (
            <button
              type="button"
              onClick={openChat}
              className="flex items-center gap-1.5 rounded-full border border-border bg-white px-3 py-1.5 text-[13px] font-bold text-ink transition-colors hover:border-gray-400"
            >
              <Icon name="chat" size={15} />
              Open chat
            </button>
          )}
          {showFilters && <ReportFilters />}
          {showClientToggle && (
            <button
              type="button"
              aria-pressed={isClientView}
              onClick={toggleClientView}
              className={cn(
                'flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[13px] font-bold transition-colors',
                isClientView ? 'border-red bg-red-tint text-red-dark' : 'border-border bg-white text-ink hover:border-gray-400',
              )}
            >
              <Icon name={isClientView ? 'pencil' : 'eye'} size={15} />
              {isClientView ? 'Back to editing' : 'Preview as client'}
            </button>
          )}
        <div role="group" aria-label="Preview device" className="flex overflow-hidden rounded-full border border-border">
          {options.map((option) => (
            <button
              key={option.id}
              type="button"
              aria-pressed={option.isActive}
              onClick={() => onDeviceChange(option.id)}
              className={option.className}
            >
              <Icon name={option.icon} size={15} />
              {option.label}
            </button>
          ))}
        </div>
        </div>
      </div>

      <div className={frameClassName}>
        {isDesktop && (
          <div className="flex items-center gap-3 border-b border-gray-200 bg-white px-3.5 py-2.5">
            <span aria-hidden="true" className="flex gap-1.5">
              <span className="size-2.5 rounded-full bg-gray-300" />
              <span className="size-2.5 rounded-full bg-gray-300" />
              <span className="size-2.5 rounded-full bg-gray-300" />
            </span>
            <span className="min-w-0 grow truncate rounded-md bg-gray-100 px-3 py-1 font-mono text-xs text-gray-600">
              {url}
            </span>
          </div>
        )}
        <div ref={scrollRef} className={scrollClassName}>
          {children}
        </div>
      </div>
    </aside>
  )
}
