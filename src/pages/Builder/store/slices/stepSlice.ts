import type { SetState, StepActions } from '@/pages/Builder/store/types'

export const createStepActions = (set: SetState): StepActions => ({
  /** Keeps the device and layout, so nothing jumps when moving to step 2. */
  startEditing: () => set({ step: 'edit' }),
  backToTemplate: () => set({ step: 'template' }),
  toggleClientView: () => set((state) => ({ isClientView: !state.isClientView })),
  setWorkspaceMode: (workspaceMode) => set({ workspaceMode }),
  openChat: () => set({ isChatOpen: true }),
  closeChat: () => set({ isChatOpen: false }),
})
