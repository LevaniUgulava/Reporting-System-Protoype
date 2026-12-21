export const useAvatar = (name: string, size: number) => {
  const initials =
    name
      .split(' ')
      .map((word) => word[0])
      .filter(Boolean)
      .slice(0, 2)
      .join('')
      .toUpperCase() || '·'

  return { initials, style: { width: size, height: size, fontSize: size * 0.38 } }
}
