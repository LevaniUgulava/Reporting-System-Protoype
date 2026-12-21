import { Badge } from '@/components/Badge/Badge'
import { Button } from '@/components/Button/Button'
import { Eyebrow } from '@/components/Eyebrow/Eyebrow'
import { Icon } from '@/components/Icon/Icon'
import { IconButton } from '@/components/IconButton/IconButton'
import { useBuilderHeader } from '@/pages/Builder/components/BuilderHeader/useBuilderHeader'
import { StepIndicator } from '@/pages/Builder/components/StepIndicator/StepIndicator'

export const BuilderHeader = () => {
  const { report, undo, redo, canUndo, canRedo } = useBuilderHeader()

  return (
  <header className="flex flex-wrap items-center justify-between gap-4">
    <div className="flex flex-col gap-1.5">
      <Eyebrow>Report builder</Eyebrow>
      <h1 className="m-0 text-[28px] leading-[1.1] font-black tracking-[-0.01em] text-black">{report.title}</h1>
      <div className="flex flex-wrap items-center gap-2 text-sm text-gray-700">
        <Badge>{report.status}</Badge>
        <span>Compared with {report.comparedWith}</span>
        <span aria-hidden="true">·</span>
        <span>{report.language}</span>
        <span aria-hidden="true">·</span>
        <span>Data date {report.dataDate}</span>
        <span aria-hidden="true">·</span>
        <span>{report.dataSource}</span>
      </div>
      <div className="pt-1.5">
        <StepIndicator />
      </div>
    </div>

    <div className="flex flex-wrap items-center gap-2">
      <span className="flex items-center gap-1.5 pr-1 text-[13px] text-gray-700">
        <Icon name="check" size={16} />
        All changes saved
      </span>
      <IconButton icon="undo" label="Undo" onClick={undo} disabled={!canUndo} />
      <IconButton icon="redo" label="Redo" onClick={redo} disabled={!canRedo} />
      <Button variant="secondary">Report settings</Button>
      <Button>Publish</Button>
    </div>
  </header>
  )
}
