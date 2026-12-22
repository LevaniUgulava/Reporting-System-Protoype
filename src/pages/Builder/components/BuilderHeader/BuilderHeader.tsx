import { Badge } from '@/components/Badge/Badge'
import { Button } from '@/components/Button/Button'
import { Eyebrow } from '@/components/Eyebrow/Eyebrow'
import { Icon } from '@/components/Icon/Icon'
import { IconButton } from '@/components/IconButton/IconButton'
import { useBuilderHeader } from '@/pages/Builder/components/BuilderHeader/useBuilderHeader'
import { StepIndicator } from '@/pages/Builder/components/StepIndicator/StepIndicator'

export const BuilderHeader = () => {
  const { report, undo, redo, canUndo, canRedo, isTemplateStep, canGoNext, goNext, goBack } = useBuilderHeader()

  return (
    <header className="flex flex-col gap-3">
      <div className="flex flex-col gap-1.5">
        <Eyebrow>Report builder</Eyebrow>
        <h1 className="m-0 text-[28px] leading-[1.1] font-black tracking-[-0.01em] text-black">{report.title} report</h1>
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
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <StepIndicator />

        <div className="flex flex-wrap items-center gap-2">
          <IconButton icon="undo" label="Undo" size={36} iconSize={16} onClick={undo} disabled={!canUndo} />
          <IconButton icon="redo" label="Redo" size={36} iconSize={16} onClick={redo} disabled={!canRedo} />
          <span aria-hidden="true" className="mx-1 h-6 w-px bg-border" />
          {isTemplateStep ? (
            <Button variant="dark" size="sm" disabled={!canGoNext} onClick={goNext} title={canGoNext ? undefined : 'Choose at least one module first'}>
              Next
              <Icon name="chevronRight" size={16} />
            </Button>
          ) : (
            <>
              <Button variant="secondary" size="sm" onClick={goBack}>
                <Icon name="chevronLeft" size={16} />
                Back
              </Button>
              <Button size="sm">Publish</Button>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
