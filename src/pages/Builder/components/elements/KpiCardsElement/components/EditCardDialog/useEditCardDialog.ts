import { useEffect, type ChangeEvent, type FormEvent, type MouseEvent } from 'react'
import type { EditCardDialogProps } from '@/pages/Builder/components/elements/KpiCardsElement/components/EditCardDialog/types'

export const useEditCardDialog = ({ pickMetric, setNameEn, setNameKa, save, close }: EditCardDialogProps) => {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [close])

  return {
    handleMetricChange: (event: ChangeEvent<HTMLSelectElement>) => pickMetric(event.target.value),
    handleNameEnChange: (event: ChangeEvent<HTMLInputElement>) => setNameEn(event.target.value),
    handleNameKaChange: (event: ChangeEvent<HTMLInputElement>) => setNameKa(event.target.value),
    handleSubmit: (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault()
      save()
    },
    /** Close only when the backdrop itself is clicked, not the dialog. */
    handleBackdropClick: (event: MouseEvent<HTMLDivElement>) => {
      if (event.target === event.currentTarget) close()
    },
  }
}
