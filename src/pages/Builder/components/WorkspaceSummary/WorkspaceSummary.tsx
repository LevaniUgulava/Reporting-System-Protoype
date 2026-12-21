import { Button } from '@/components/Button/Button'
import { useWorkspaceSummary } from '@/pages/Builder/components/WorkspaceSummary/useWorkspaceSummary'

export const WorkspaceSummary = () => {
  const { count, names, backToTemplate } = useWorkspaceSummary()

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-white px-4 py-3">
      <div className="flex min-w-0 items-center gap-3">
        <span className="font-mono text-xs font-bold tracking-[0.06em] whitespace-nowrap text-gray-600 uppercase">
          Template · {count} {count === 1 ? 'module' : 'modules'}
        </span>
        <span className="truncate text-sm font-semibold text-ink">{names}</span>
      </div>
      <Button variant="secondary" size="sm" onClick={backToTemplate}>
        Edit template
      </Button>
    </div>
  )
}
