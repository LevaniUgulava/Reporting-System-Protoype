import type { IconName } from '@/types/icon'
import type { IconDefinition } from '@/components/Icon/types'

export const ICONS: Record<IconName, IconDefinition> = {
  dashboard: {
    shape: (
      <>
        <rect x="3" y="3" width="7" height="9" rx="1.5" />
        <rect x="14" y="3" width="7" height="5" rx="1.5" />
        <rect x="14" y="12" width="7" height="9" rx="1.5" />
        <rect x="3" y="16" width="7" height="5" rx="1.5" />
      </>
    ),
  },
  businesses: {
    shape: (
      <>
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      </>
    ),
  },
  connections: {
    shape: (
      <>
        <path d="M9 7V3" />
        <path d="M15 7V3" />
        <path d="M6 7h12v4a6 6 0 0 1-12 0z" />
        <path d="M12 17v4" />
      </>
    ),
  },
  dictionary: {
    shape: (
      <>
        <path d="M4 19.5V5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z" />
        <path d="M8 7h7" />
        <path d="M8 11h5" />
      </>
    ),
  },
  approvals: {
    shape: (
      <>
        <path d="M9 12l2 2 4-4" />
        <circle cx="12" cy="12" r="9" />
      </>
    ),
  },
  users: {
    shape: (
      <>
        <circle cx="9" cy="8" r="3.5" />
        <path d="M2.5 20a6.5 6.5 0 0 1 13 0" />
        <path d="M16 4.5a3.5 3.5 0 0 1 0 7" />
        <path d="M18 14.5a6.5 6.5 0 0 1 3.5 5.5" />
      </>
    ),
  },
  chat: { shape: <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" /> },
  check: { shape: <path d="M20 6L9 17l-5-5" /> },
  undo: {
    shape: (
      <>
        <path d="M9 14L4 9l5-5" />
        <path d="M4 9h11a5 5 0 0 1 0 10h-3" />
      </>
    ),
  },
  redo: {
    shape: (
      <>
        <path d="M15 14l5-5-5-5" />
        <path d="M20 9H9a5 5 0 0 0 0 10h3" />
      </>
    ),
  },
  drag: {
    filled: true,
    shape: (
      <>
        <circle cx="9" cy="6" r="1.6" />
        <circle cx="15" cy="6" r="1.6" />
        <circle cx="9" cy="12" r="1.6" />
        <circle cx="15" cy="12" r="1.6" />
        <circle cx="9" cy="18" r="1.6" />
        <circle cx="15" cy="18" r="1.6" />
      </>
    ),
  },
  pencil: {
    shape: (
      <>
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" />
      </>
    ),
  },
  eye: {
    shape: (
      <>
        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
        <circle cx="12" cy="12" r="3" />
      </>
    ),
  },
  eyeOff: {
    shape: (
      <>
        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
        <path d="M4 20L20 4" />
      </>
    ),
  },
  moreVertical: {
    filled: true,
    shape: (
      <>
        <circle cx="12" cy="5" r="1.8" />
        <circle cx="12" cy="12" r="1.8" />
        <circle cx="12" cy="19" r="1.8" />
      </>
    ),
  },
  more: {
    filled: true,
    shape: (
      <>
        <circle cx="5" cy="12" r="1.8" />
        <circle cx="12" cy="12" r="1.8" />
        <circle cx="19" cy="12" r="1.8" />
      </>
    ),
  },
  plus: { shape: <path d="M12 5v14M5 12h14" /> },
  close: { shape: <path d="M6 6l12 12M18 6L6 18" /> },
  chevronLeft: { shape: <path d="M15 18l-6-6 6-6" /> },
  chevronRight: { shape: <path d="M9 6l6 6-6 6" /> },
  info: {
    shape: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 11v5" />
        <path d="M12 8h.01" />
      </>
    ),
  },
  panelClose: {
    shape: (
      <>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M9 4v16" />
        <path d="M16 10l-2 2 2 2" />
      </>
    ),
  },
  phone: {
    shape: (
      <>
        <rect x="6" y="2.5" width="12" height="19" rx="2.5" />
        <path d="M11 18h2" />
      </>
    ),
  },
  desktop: {
    shape: (
      <>
        <rect x="2.5" y="4" width="19" height="13" rx="2" />
        <path d="M8 21h8" />
        <path d="M12 17v4" />
      </>
    ),
  },
  panelOpen: {
    shape: (
      <>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M9 4v16" />
        <path d="M14 10l2 2-2 2" />
      </>
    ),
  },
}
