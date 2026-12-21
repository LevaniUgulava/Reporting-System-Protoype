import type { AvatarProps } from '@/components/Avatar/types'
import { useAvatar } from '@/components/Avatar/useAvatar'

export const Avatar = ({ name, size = 40 }: AvatarProps) => {
  const { initials, style } = useAvatar(name, size)

  return (
    <span
      aria-label={name}
      style={style}
      className="inline-flex flex-none items-center justify-center rounded-full bg-red font-extrabold tracking-[0.02em] text-white"
    >
      {initials}
    </span>
  )
}
