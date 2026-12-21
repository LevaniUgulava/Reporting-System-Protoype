import type { EyebrowProps } from '@/components/Eyebrow/types'

export const Eyebrow = ({ children }: EyebrowProps) => (
  <div className="flex items-center gap-2 font-mono text-[13px] font-bold uppercase tracking-[0.18em] text-red">
    <span aria-hidden="true" className="opacity-85">
      //
    </span>
    <span>{children}</span>
  </div>
)
