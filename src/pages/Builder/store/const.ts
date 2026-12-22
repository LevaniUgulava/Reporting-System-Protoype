import type { ChatState, DefaultElementItems, PreviewState, ReportState, StepState } from '@/pages/Builder/store/types'

export const INITIAL_REPORT_STATE: ReportState = {
  history: { past: [], present: [], future: [], lastMergeKey: null },
  drag: null,
  chosenKey: null,
}

export const INITIAL_STEP_STATE: StepState = {
  step: 'template',
  isClientView: false,
  workspaceMode: 'chat',
  isChatOpen: true,
}

export const INITIAL_PREVIEW_STATE: PreviewState = { device: 'phone' }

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

/** Sample items copied into a report when its module is picked, keyed by element key. */
export const DEFAULT_ELEMENT_ITEMS: DefaultElementItems = {
  'campaigns.concentration': [
    { id: 'c1', label: 'iPhone16 Prospecting', value: 4300 },
    { id: 'c2', label: 'Galaxy Retargeting', value: 3900 },
    { id: 'c3', label: 'Awareness Brand', value: 2800 },
    { id: 'c4', label: 'Other campaigns', value: 1400 },
  ],
  'demographics.regions': [
    { id: 'r1', label: 'Tbilisi', value: 6200 },
    { id: 'r2', label: 'Batumi', value: 1900 },
    { id: 'r3', label: 'Kutaisi', value: 1100 },
    { id: 'r4', label: 'Rustavi', value: 640 },
  ],
}
