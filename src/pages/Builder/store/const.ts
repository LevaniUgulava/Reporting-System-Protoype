import { NEW_REPORT } from '@/pages/Builder/const'
import type { ReportSnapshot } from '@/pages/Builder/types'
import type { ChatState, PreviewState, PublishState, ReportState, StepState } from '@/pages/Builder/store/types'

export const INITIAL_REPORT_STATE: ReportState = {
  report: NEW_REPORT,
  history: { past: [], present: [], future: [], lastMergeKey: null },
  drag: null,
  selectedModuleKey: null,
}

export const INITIAL_STEP_STATE: StepState = {
  step: 'setup',
  isClientView: false,
  workspaceMode: 'chat',
  isChatOpen: true,
}

export const INITIAL_PREVIEW_STATE: PreviewState = { device: 'phone' }

export const INITIAL_PUBLISH_STATE: PublishState = { publishedReports: {} }

/** One stored array, so the selector never returns a new one. */
export const NO_SNAPSHOTS: ReportSnapshot[] = []

/** Sample conversation from the BuilderChat design. */
export const INITIAL_CHAT_STATE: ChatState = {
  messages: [
    { id: 'm1', role: 'user', text: 'Build the October report for EE, compared with September. Same layout as last month.' },
    {
      id: 'm2',
      role: 'assistant',
      text: 'Draft ready with 9 modules. Two things to check: Google Ads has no data for October 14, and no target is set for registrations.',
    },
    { id: 'm3', role: 'event', text: 'You renamed Campaigns to Top campaigns' },
    { id: 'm4', role: 'event', text: 'You moved Spend before Revenue' },
    { id: 'm5', role: 'user', text: 'Hide demographics and switch the report to Georgian.' },
    { id: 'm6', role: 'assistant', text: 'Done. Demographics is hidden and the report is in Georgian.' },
  ],
}

export const CHAT_NOT_CONNECTED_REPLY =
  'The chat is not connected in the prototype yet. Switch to Manual to change the report.'
