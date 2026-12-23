import { Button } from '@/components/Button/Button'
import { IconButton } from '@/components/IconButton/IconButton'
import { FIELD_CLASS, LABEL_CLASS } from '@/pages/Builder/components/elements/KpiCardsElement/components/EditCardDialog/const'
import type { EditCardDialogProps } from '@/pages/Builder/components/elements/KpiCardsElement/components/EditCardDialog/types'
import { useEditCardDialog } from '@/pages/Builder/components/elements/KpiCardsElement/components/EditCardDialog/useEditCardDialog'

export const EditCardDialog = (props: EditCardDialogProps) => {
  const { draft, context, metricOptions, formula, direction, comparedWith, position, count, remove, close } = props
  const { handleMetricChange, handleNameEnChange, handleNameKaChange, handleSubmit, handleBackdropClick } =
    useEditCardDialog(props)

  return (
    <div
      onClick={handleBackdropClick}
      className="fixed inset-0 z-50 flex items-start justify-center bg-overlay px-4 pt-[15vh] pb-4"
    >
      <form
        role="dialog"
        aria-modal="true"
        aria-labelledby="edit-card-title"
        onSubmit={handleSubmit}
        className="flex w-full max-w-110 flex-col gap-4 rounded-[18px] bg-white p-[22px]"
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-col gap-0.5">
            <span id="edit-card-title" className="text-lg font-extrabold text-black">
              Edit card
            </span>
            <span className="text-[13px] text-gray-700">
              {context} · card {position} of {count}
            </span>
          </div>
          <IconButton icon="close" label="Close" variant="plain" size={40} onClick={close} />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="card-metric" className={LABEL_CLASS}>
            Metric
          </label>
          <select id="card-metric" value={draft.metricKey} onChange={handleMetricChange} className={FIELD_CLASS}>
            {metricOptions.map((option) => (
              <option key={option.id} value={option.id} disabled={option.disabled}>
                {option.label}
              </option>
            ))}
          </select>
          <span className="text-[13px] leading-normal text-gray-700">Only metrics allowed in KPI cards are listed.</span>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <div className="flex flex-[1_1_170px] flex-col gap-1.5">
            <label htmlFor="card-name-en" className={LABEL_CLASS}>
              Name (English)
            </label>
            <input id="card-name-en" type="text" value={draft.labelEn} onChange={handleNameEnChange} className={FIELD_CLASS} />
          </div>
          <div className="flex flex-[1_1_170px] flex-col gap-1.5">
            <label htmlFor="card-name-ka" className={LABEL_CLASS}>
              Name (Georgian)
            </label>
            <input id="card-name-ka" type="text" value={draft.labelKa} onChange={handleNameKaChange} className={FIELD_CLASS} />
          </div>
        </div>

        <dl className="m-0 flex flex-col gap-2 rounded-xl bg-gray-50 px-3.5 py-3 text-sm">
          <div className="flex justify-between gap-3">
            <dt className="text-gray-700">Formula</dt>
            <dd className="m-0 font-bold">{formula}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-gray-700">Good direction</dt>
            <dd className="m-0 font-bold">{direction}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-gray-700">Compared with</dt>
            <dd className="m-0 font-bold">{comparedWith}</dd>
          </div>
        </dl>
        <span className="text-[13px] leading-normal text-gray-700">
          Formula and direction come from the metric dictionary. Changes are checked before saving and can be undone.
        </span>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={remove}
            className="min-h-10 rounded-xl bg-transparent px-3.5 text-sm font-bold text-red-dark hover:bg-red-tint"
          >
            Remove card
          </button>
          <div className="flex gap-2">
            <Button variant="secondary" size="sm" onClick={close}>
              Cancel
            </Button>
            <Button variant="dark" size="sm" type="submit">
              Save
            </Button>
          </div>
        </div>
      </form>
    </div>
  )
}
