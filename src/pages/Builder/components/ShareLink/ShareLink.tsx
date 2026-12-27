import { CheckIcon, CopyIcon, Share2Icon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/utils/cn'
import { DOT_STYLES } from '@/pages/Builder/components/ShareLink/const'
import type { ShareLinkProps } from '@/pages/Builder/components/ShareLink/types'
import { useShareLink } from '@/pages/Builder/components/ShareLink/useShareLink'

/** A label, the link's address, and copy and share buttons, on one line. Clicking the address opens it in a new tab. */
export const ShareLink = (props: ShareLinkProps) => {
  const { kind, label, className } = props
  const { url, urlText, isCopied, isFailed, message, copy, share } = useShareLink(props)

  return (
    <span className={cn('flex min-w-0 items-center', className)}>
      {kind && <span aria-hidden="true" className={cn('mr-1.5 size-2 shrink-0 rounded-full', DOT_STYLES[kind])} />}
      <span className="mr-1.5 text-[13px] font-bold whitespace-nowrap text-ink">{label}</span>
      <a
        href={url}
        target="_blank"
        rel="noreferrer"
        title={url}
        className="min-w-0 truncate rounded-md bg-gray-100 px-2 py-1.5 font-mono text-[11px] leading-4 text-ink hover:underline"
      >
        {urlText}
      </a>
      <Button type="button" variant="ghost" size="icon-sm" aria-label={`Copy link: ${label}`} title="Copy link" onClick={copy}>
        {isCopied ? <CheckIcon /> : <CopyIcon />}
      </Button>
      <Button type="button" variant="ghost" size="icon-sm" aria-label={`Share link: ${label}`} title="Share link" onClick={share}>
        <Share2Icon />
      </Button>
      <span role="status" className={cn('text-xs text-destructive', !isFailed && 'sr-only')}>
        {message}
      </span>
    </span>
  )
}
