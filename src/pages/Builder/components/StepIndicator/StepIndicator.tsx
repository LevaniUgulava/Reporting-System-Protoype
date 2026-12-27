import { Icon } from '@/components/Icon/Icon'
import { useStepIndicator } from '@/pages/Builder/components/StepIndicator/useStepIndicator'
import { cn } from '@/utils/cn'

export const StepIndicator = () => {
  const { steps, goTo } = useStepIndicator()

  return (
    <ol aria-label="Builder steps" className="m-0 flex list-none flex-wrap items-center gap-2 p-0">
      {steps.map((step, index) => (
        <li key={step.id} className="flex items-center gap-2">
          {index > 0 && (
            <span aria-hidden="true" className="text-gray-400">
              <Icon name="chevronRight" size={16} />
            </span>
          )}
          <button
            type="button"
            aria-current={step.isCurrent ? 'step' : undefined}
            disabled={step.isDisabled}
            onClick={() => goTo(step.id)}
            className={cn(
              'flex items-center gap-2 rounded-full border px-3 py-1.5 text-[13px] font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-45',
              step.isCurrent ? 'border-black bg-black text-white' : 'border-border bg-white text-ink enabled:hover:border-gray-400',
            )}
          >
            <span
              className={cn(
                'flex size-5 items-center justify-center rounded-full font-mono text-[11px]',
                step.isCurrent ? 'bg-red text-white' : 'bg-gray-150 text-gray-700',
              )}
            >
              {step.number}
            </span>
            {step.label}
          </button>
        </li>
      ))}
    </ol>
  )
}
