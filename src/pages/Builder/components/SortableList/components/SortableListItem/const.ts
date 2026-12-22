export const ITEM_STATES = {
  dragging: 'border-2 border-dashed border-gray-400 bg-gray-50 opacity-55',
  selected: 'border-2 border-black bg-white',
  idle: 'border border-border bg-white hover:border-gray-400',
} as const

export const ITEM_CONTENT = 'flex min-h-9 min-w-0 items-center gap-2 rounded-lg bg-transparent px-1.5 text-left text-sm font-bold text-black'
