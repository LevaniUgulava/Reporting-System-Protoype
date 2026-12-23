import type { ElementProps } from '@/pages/Builder/components/elements/types'
import type { ElementNote } from '@/pages/Builder/types'

/** The team's written notes: edit, add and remove. */
export const useNoteElement = ({ element, onChange }: ElementProps) => {
  const { notes } = element

  return {
    notes,
    updateNote: (id: string, field: keyof Omit<ElementNote, 'id'>, value: string) =>
      onChange?.(
        { ...element, notes: notes.map((note) => (note.id === id ? { ...note, [field]: value } : note)) },
        `note:${id}:${field}`,
      ),
    addNote: () => onChange?.({ ...element, notes: [...notes, { id: crypto.randomUUID(), title: 'New note', text: '' }] }),
    removeNote: (id: string) => onChange?.({ ...element, notes: notes.filter((note) => note.id !== id) }),
  }
}
