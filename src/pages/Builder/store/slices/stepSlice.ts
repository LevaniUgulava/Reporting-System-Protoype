import type { SetState, StepActions } from '@/pages/Builder/store/types'

export const createStepActions = (set: SetState): StepActions => ({
  /** Step 2 gets the full width, so the preview switches to desktop. */
  startEditing: () => set({ step: 'edit', device: 'desktop' }),
  backToTemplate: () => set({ step: 'template' }),
  toggleClientView: () => set((state) => ({ isClientView: !state.isClientView })),
})
