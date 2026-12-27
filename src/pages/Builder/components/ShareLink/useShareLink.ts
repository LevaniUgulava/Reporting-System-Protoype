import { useEffect, useState } from 'react'
import { COPY_STATUS_DURATION } from '@/pages/Builder/components/ShareLink/const'
import type { CopyStatus, ShareLinkProps } from '@/pages/Builder/components/ShareLink/types'

export const useShareLink = ({ path, title }: ShareLinkProps) => {
  const [status, setStatus] = useState<CopyStatus>('idle')
  const url = `${window.location.origin}${path}`

  useEffect(() => {
    if (status === 'idle') return
    const timer = setTimeout(() => setStatus('idle'), COPY_STATUS_DURATION)
    return () => clearTimeout(timer)
  }, [status])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url)
      setStatus('copied')
    } catch {
      setStatus('failed')
    }
  }

  /** The device's own share menu. A browser without one copies the link. */
  const share = async () => {
    if (!('share' in navigator)) return copy()
    try {
      await navigator.share({ title, url })
    } catch (error) {
      /** Closing the menu is not an error. */
      if (!(error instanceof DOMException && error.name === 'AbortError')) await copy()
    }
  }

  return {
    url,
    /** Shorter to read; the link itself is complete. */
    urlText: url.replace(/^https?:\/\//, ''),
    isCopied: status === 'copied',
    isFailed: status === 'failed',
    message: status === 'copied' ? 'Link copied' : status === 'failed' ? 'Could not copy. Open the link and copy it there.' : '',
    copy,
    share,
  }
}
