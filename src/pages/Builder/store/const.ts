import type { DefaultElementItems, PreviewState, ReportState, StepState } from '@/pages/Builder/store/types'

export const INITIAL_REPORT_STATE: ReportState = {
  history: { past: [], present: [], future: [], lastMergeKey: null },
  drag: null,
  chosenKey: null,
}

export const INITIAL_STEP_STATE: StepState = { step: 'template', isClientView: false }

export const INITIAL_PREVIEW_STATE: PreviewState = { device: 'phone' }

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
