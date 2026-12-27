import type { StoreApi } from 'zustand'
import type {
  BuilderStep,
  ChatMessage,
  ModuleKey,
  PreviewDevice,
  PublishedReport,
  Report,
  ReportElement,
  ReportModule,
  WorkspaceMode,
} from '@/pages/Builder/types'

/** Undo/redo history of the report's modules. */
export interface ReportHistory {
  past: ReportModule[][]
  present: ReportModule[]
  future: ReportModule[][]
  /** Merge key of the last change; consecutive changes with the same key are one undo step. */
  lastMergeKey: string | null
}

/** A drag in progress: a module in the report order, or an element inside one module. */
export type ListDrag =
  | { kind: 'module'; key: ModuleKey; startModules: ReportModule[] }
  | { kind: 'element'; moduleKey: ModuleKey; key: string; startModules: ReportModule[] }

// ---- Report slice: the modules, their elements, with undo/redo ----

export interface ReportState {
  /** Name, period and comparison (first step), and the filters of the whole report (edit step). Not part of undo/redo, which covers the modules. */
  report: Report
  history: ReportHistory
  drag: ListDrag | null
  /** Module clicked in the order list; see `selectSelectedModuleKey` for the fallback. */
  selectedModuleKey: ModuleKey | null
}

export interface ReportActions {
  updateReport: (patch: Partial<Pick<Report, 'title' | 'period' | 'comparison' | 'filters'>>) => void
  /** Adds a copy of the module's template to the report. */
  addModule: (key: ModuleKey) => void
  removeModule: (key: ModuleKey) => void
  /** Pick a module (and select it), or unpick it if already picked. */
  toggleModule: (key: ModuleKey) => void
  /** Shows the element (at the end), or hides it if shown. Its edits are kept either way. */
  toggleElementVisibility: (moduleKey: ModuleKey, elementKey: string) => void
  /** Saves an edited element. `field` merges continuous typing into one undo step. */
  updateElement: (moduleKey: ModuleKey, elementKey: string, element: ReportElement, field?: string) => void
  startModuleDrag: (key: ModuleKey) => void
  dragModuleOver: (targetKey: ModuleKey) => void
  startElementDrag: (moduleKey: ModuleKey, elementKey: string) => void
  dragElementOver: (targetKey: string) => void
  /** Ends either drag; records one undo step if the order changed. */
  endDrag: () => void
  undo: () => void
  redo: () => void
  selectModule: (key: ModuleKey) => void
}

// ---- Step slice: setup → template → edit → share, chat or manual workspace, and "Preview as client" ----

export interface StepState {
  step: BuilderStep
  isClientView: boolean
  /** Template step: chat or manual workspace. Not persisted: it always opens in chat. */
  workspaceMode: WorkspaceMode
  /** Edit step: whether the chat panel is shown next to the preview. Editing works either way. */
  isChatOpen: boolean
}

export interface StepActions {
  goToStep: (step: BuilderStep) => void
  toggleClientView: () => void
  setWorkspaceMode: (mode: WorkspaceMode) => void
  /** Edit step: show the chat panel. */
  openChat: () => void
  /** Edit step: hide the chat panel; the preview takes the full width. */
  closeChat: () => void
}

// ---- Preview slice: phone or desktop frame ----

export interface PreviewState {
  device: PreviewDevice
}

export interface PreviewActions {
  setDevice: (device: PreviewDevice) => void
}

// ---- Chat slice: one conversation for both steps (UI only, not persisted) ----

export interface ChatState {
  messages: ChatMessage[]
}

export interface ChatActions {
  /** Adds the user's message and a fixed reply. The chat changes nothing in the report yet. */
  sendMessage: (text: string) => void
}

// ---- Publish slice: the live reports and their snapshots (persisted) ----

export interface PublishState {
  /** By report slug. */
  publishedReports: Record<string, PublishedReport>
}

export interface PublishActions {
  /** Makes the report accessible at its live link. From then on the link follows every edit (`store/syncLiveReport.ts`). */
  publish: () => void
  /** Back to draft: the client can't open the live link or the snapshots. Publishing again brings the same links back. */
  unpublish: () => void
  /** Saves a static copy of the published report, numbers included, behind its own link. */
  createSnapshot: () => void
}

// ---- The whole store ----

export type ReportBuilderActions = ReportActions & StepActions & PreviewActions & ChatActions & PublishActions

export type ReportBuilderState = ReportState &
  StepState &
  PreviewState &
  ChatState &
  PublishState & {
    /** Grouped so components can select all actions without re-rendering on state changes. */
    actions: ReportBuilderActions
  }

export type SetState = StoreApi<ReportBuilderState>['setState']
export type GetState = StoreApi<ReportBuilderState>['getState']
