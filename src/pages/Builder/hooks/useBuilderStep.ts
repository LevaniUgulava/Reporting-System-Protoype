import { useState } from 'react'
import type { BuilderStep } from '@/pages/Builder/types'

/**
 * Two-step flow: 'template' (choose modules and elements) → 'edit' (edit content in the preview).
 * `isClientView` hides edit controls in the edit step to check what the client will see.
 */
export const useBuilderStep = () => {
  const [step, setStep] = useState<BuilderStep>('template')
  const [isClientView, setIsClientView] = useState(false)

  return {
    step,
    setStep,
    isClientView,
    toggleClientView: () => setIsClientView((current) => !current),
    /** Edit controls show only in the edit step, and not while previewing as the client. */
    isEdit: step === 'edit' && !isClientView,
  }
}
