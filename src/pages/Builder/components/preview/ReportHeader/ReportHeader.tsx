import { LANGUAGE_OPTIONS } from '@/pages/Builder/components/preview/ReportHeader/const'
import type { ReportHeaderProps } from '@/pages/Builder/components/preview/ReportHeader/types'
import { cn } from '@/utils/cn'

export const ReportHeader = ({ clientMark, title, comparison, dataSource, filterText, language, onLanguageChange }: ReportHeaderProps) => (
  <header className="flex flex-col gap-3.5">
    <div className="flex items-center justify-between gap-2.5">
      <div className="flex items-center gap-2.5">
        <span aria-hidden="true" className="flex size-10 items-center justify-center rounded-[10px] bg-black font-black text-white">
          {clientMark}
        </span>
        <span className="text-lg leading-none font-black tracking-[-0.03em] text-red">Redberry</span>
      </div>
      <div role="group" aria-label="Language" className="flex overflow-hidden rounded-full border border-border text-[13px] font-bold">
        {LANGUAGE_OPTIONS.map((option) => (
          <button
            key={option.id}
            type="button"
            aria-pressed={language === option.id}
            onClick={() => onLanguageChange(option.id)}
            className={cn('px-3 py-2', language === option.id ? 'bg-black text-white' : 'bg-white text-ink')}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
    <div className="flex flex-col gap-1">
      <h1 className="m-0 text-[28px] leading-[1.15] font-black text-black @2xl:text-[44px]">{title}</h1>
      <span className="text-sm text-gray-700">{comparison}</span>
      {filterText && <span className="text-sm font-semibold text-ink">{filterText}</span>}
      <span className="text-xs text-gray-600">{dataSource}</span>
    </div>
  </header>
)
