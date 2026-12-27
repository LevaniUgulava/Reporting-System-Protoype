import type { FullPreviewProps } from '@/pages/Builder/components/FullPreview/types'
import { useFullPreview } from '@/pages/Builder/components/FullPreview/useFullPreview'

/** The report at full width and height, as the client opens it on a computer. It scrolls with the page. */
export const FullPreview = ({ children }: FullPreviewProps) => {
  useFullPreview()

  return (
    <section
      aria-label="Report preview"
      className="@container rounded-2xl border border-border bg-gray-50 px-4 pt-6 pb-10 sm:px-6 sm:pt-10 sm:pb-16"
    >
      {children}
    </section>
  )
}
