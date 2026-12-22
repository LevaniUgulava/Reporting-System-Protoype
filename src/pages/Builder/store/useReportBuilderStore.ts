import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { STORAGE_KEYS } from '@/const/storage'
import {
  INITIAL_CHAT_STATE,
  INITIAL_PREVIEW_STATE,
  INITIAL_REPORT_STATE,
  INITIAL_STEP_STATE,
} from '@/pages/Builder/store/const'
import { createChatActions } from '@/pages/Builder/store/slices/chatSlice'
import { createPreviewActions } from '@/pages/Builder/store/slices/previewSlice'
import { createReportActions } from '@/pages/Builder/store/slices/reportSlice'
import { createStepActions } from '@/pages/Builder/store/slices/stepSlice'
import type { ReportBuilderState } from '@/pages/Builder/store/types'

/**
 * The report builder store: four slices combined into one store.
 * - report:  modules, elements and their content, with undo/redo (`slices/reportSlice`)
 * - step:    template → edit, chat or manual, and "Preview as client" (`slices/stepSlice`)
 * - preview: phone or desktop (`slices/previewSlice`), the only persisted value
 * - chat:    one conversation for both steps (`slices/chatSlice`), UI only
 *
 * Read with the selectors in `store/selectors.ts`; change only through `actions`.
 */
export const useReportBuilderStore = create<ReportBuilderState>()(
  persist(
    (set, get) => ({
      ...INITIAL_REPORT_STATE,
      ...INITIAL_STEP_STATE,
      ...INITIAL_PREVIEW_STATE,
      ...INITIAL_CHAT_STATE,
      actions: {
        ...createReportActions(set, get),
        ...createStepActions(set),
        ...createPreviewActions(set),
        ...createChatActions(set),
      },
    }),
    {
      name: STORAGE_KEYS.reportBuilder,
      partialize: (state) => ({ device: state.device }),
    },
  ),
)
