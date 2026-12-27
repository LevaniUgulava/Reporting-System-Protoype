import type { StepOption } from '@/pages/Builder/components/StepIndicator/types'

export const BUILDER_STEPS: StepOption[] = [
  { id: 'setup', number: 1, label: 'Name and period' },
  { id: 'template', number: 2, label: 'Choose template' },
  { id: 'edit', number: 3, label: 'Edit' },
  { id: 'share', number: 4, label: 'Preview and share' },
]
