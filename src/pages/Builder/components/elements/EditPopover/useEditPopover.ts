import { useEffect, useLayoutEffect, useRef } from 'react'
import { POPOVER_GAP, POPOVER_WIDTH } from '@/pages/Builder/components/elements/EditPopover/const'
import type { EditPopoverProps } from '@/pages/Builder/components/elements/EditPopover/types'

/** Position and closing of the popover. */
export const useEditPopover = ({ anchor, onClose }: EditPopoverProps) => {
  const popoverRef = useRef<HTMLDivElement>(null)

  /** Below the edited box, so it stays visible, or above it when there is no room. Always inside the window. */
  useLayoutEffect(() => {
    const popover = popoverRef.current
    if (!popover) return
    const place = () => {
      const box = (anchor.closest('[role=group]') ?? anchor).getBoundingClientRect()
      const below = box.bottom + POPOVER_GAP
      const fitsBelow = below + popover.offsetHeight + POPOVER_GAP <= window.innerHeight
      const top = fitsBelow ? below : Math.max(POPOVER_GAP, box.top - POPOVER_GAP - popover.offsetHeight)
      const left = Math.max(box.left, anchor.getBoundingClientRect().right - POPOVER_WIDTH)
      const maxLeft = window.innerWidth - POPOVER_WIDTH - POPOVER_GAP
      popover.style.top = `${top}px`
      popover.style.left = `${Math.max(POPOVER_GAP, Math.min(left, maxLeft))}px`
    }
    place()
    popover.querySelector('select')?.focus({ preventScroll: true })
    /** The content can grow, e.g. when "About this metric" opens. */
    const observer = new ResizeObserver(place)
    observer.observe(popover)
    return () => observer.disconnect()
  }, [anchor])

  /**
   * Closes on a click outside, Escape, resize, or when the user scrolls. Not on every `scroll` event:
   * an edit can resize the element and move the scroll position by itself. The ⋮ button closes it by itself.
   */
  useEffect(() => {
    const isInside = (target: EventTarget | null) => target instanceof Node && Boolean(popoverRef.current?.contains(target))
    const onPointerDown = ({ target }: PointerEvent) => {
      if (!isInside(target) && !(target instanceof Node && anchor.contains(target))) onClose()
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      onClose()
      anchor.focus()
    }
    const onUserScroll = ({ target }: Event) => {
      if (!isInside(target)) onClose()
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    window.addEventListener('wheel', onUserScroll, { passive: true })
    window.addEventListener('touchmove', onUserScroll, { passive: true })
    window.addEventListener('resize', onClose)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('wheel', onUserScroll)
      window.removeEventListener('touchmove', onUserScroll)
      window.removeEventListener('resize', onClose)
    }
  }, [anchor, onClose])

  return { popoverRef }
}
