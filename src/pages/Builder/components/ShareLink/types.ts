export type LinkKind = 'live' | 'snapshot'

export interface ShareLinkProps {
  /** Adds a colored dot before the label. */
  kind?: LinkKind
  /** Shown before the address, e.g. "Live" or a snapshot's date. */
  label: string
  path: string
  /** Report name, shown in the device's share menu. */
  title: string
  className?: string
}

export type CopyStatus = 'idle' | 'copied' | 'failed'
