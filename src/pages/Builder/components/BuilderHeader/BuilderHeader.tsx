import { Fragment } from 'react'
import { Button } from '@/components/Button/Button'
import { Eyebrow } from '@/components/Eyebrow/Eyebrow'
import { Icon } from '@/components/Icon/Icon'
import { IconButton } from '@/components/IconButton/IconButton'
import { useBuilderHeader } from '@/pages/Builder/components/BuilderHeader/useBuilderHeader'
import { StatusBadge } from '@/pages/Builder/components/StatusBadge/StatusBadge'
import { StepIndicator } from '@/pages/Builder/components/StepIndicator/StepIndicator'

export const BuilderHeader = () => {
  const { title, info, hasUndo, undo, redo, canUndo, canRedo, blockedReason, goNext, goBack, isPublished, hasStatus } = useBuilderHeader()

  return (
    <header className="flex flex-col gap-3">
      <div className="flex flex-col gap-1.5">
        <Eyebrow>Report builder</Eyebrow>
        <h1 className="m-0 text-[28px] leading-[1.1] font-black tracking-[-0.01em] wrap-anywhere text-black">{title}</h1>
        <div className="flex flex-wrap items-center gap-2 text-sm text-gray-700">
          {hasStatus && <StatusBadge isPublished={isPublished} />}
          {info.map((text, index) => (
            <Fragment key={text}>
              {index > 0 && <span aria-hidden="true">·</span>}
              <span>{text}</span>
            </Fragment>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <StepIndicator />

        <div className="flex flex-wrap items-center gap-2">
          {hasUndo && (
            <>
              <IconButton icon="undo" label="Undo" size={36} iconSize={16} onClick={undo} disabled={!canUndo} />
              <IconButton icon="redo" label="Redo" size={36} iconSize={16} onClick={redo} disabled={!canRedo} />
              <span aria-hidden="true" className="mx-1 h-6 w-px bg-border" />
            </>
          )}
          {goBack && (
            <Button variant="secondary" size="sm" onClick={goBack}>
              <Icon name="chevronLeft" size={16} />
              Back
            </Button>
          )}
          {goNext && (
            <Button variant="dark" size="sm" disabled={blockedReason !== undefined} onClick={goNext} title={blockedReason}>
              Next
              <Icon name="chevronRight" size={16} />
            </Button>
          )}
        </div>
      </div>
    </header>
  )
}
