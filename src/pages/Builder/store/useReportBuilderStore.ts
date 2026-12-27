import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { STORAGE_KEYS } from '@/const/storage'
import {
  INITIAL_CHAT_STATE,
  INITIAL_PREVIEW_STATE,
  INITIAL_PUBLISH_STATE,
  INITIAL_REPORT_STATE,
  INITIAL_STEP_STATE,
} from '@/pages/Builder/store/const'
import { createChatActions } from '@/pages/Builder/store/slices/chatSlice'
import { createPreviewActions } from '@/pages/Builder/store/slices/previewSlice'
import { createPublishActions } from '@/pages/Builder/store/slices/publishSlice'
import { createReportActions } from '@/pages/Builder/store/slices/reportSlice'
import { createStepActions } from '@/pages/Builder/store/slices/stepSlice'
import { migratePersistedState } from '@/pages/Builder/store/migrate'
import { syncLiveReport } from '@/pages/Builder/store/syncLiveReport'
import type { ReportBuilderState } from '@/pages/Builder/store/types'

/**
 * The report builder store: five slices combined into one store.
 * - report:  name, period and comparison; modules and their elements, with undo/redo (`slices/reportSlice`)
 * - step:    setup → template → edit → share, chat or manual, and "Preview as client" (`slices/stepSlice`)
 * - preview: phone or desktop (`slices/previewSlice`), persisted
 * - chat:    one conversation for both steps (`slices/chatSlice`), UI only
 * - publish: the live reports and their snapshots (`slices/publishSlice`), persisted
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
      ...INITIAL_PUBLISH_STATE,
      actions: {
        ...createReportActions(set, get),
        ...createStepActions(set),
        ...createPreviewActions(set),
        ...createChatActions(set),
        ...createPublishActions(set, get),
      },
    }),
    {
      name: STORAGE_KEYS.reportBuilder,
      version: 5,
      migrate: migratePersistedState,
      partialize: (state) => ({ device: state.device, publishedReports: state.publishedReports }),
    },
  ),
)

syncLiveReport(useReportBuilderStore)
