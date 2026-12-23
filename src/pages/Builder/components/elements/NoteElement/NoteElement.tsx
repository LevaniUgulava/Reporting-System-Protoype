import { Plus, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { useNoteElement } from '@/pages/Builder/components/elements/NoteElement/useNoteElement'
import type { ElementProps } from '@/pages/Builder/components/elements/types'

/** Text written by the team, e.g. "What happened". */
export const NoteElement = (props: ElementProps) => {
  const { notes, updateNote, addNote, removeNote } = useNoteElement(props)

  if (!props.isEdit) {
    return notes.map((note) => (
      <Card key={note.id} className="gap-1 bg-muted/60 px-3.5 py-3 text-[13px] shadow-none">
        <h3 className="font-bold">{note.title}</h3>
        <p className="whitespace-pre-line">{note.text}</p>
      </Card>
    ))
  }

  return (
    <>
      {notes.map((note) => (
        <Card key={note.id} role="group" aria-label={`Note: ${note.title}`} className="gap-1.5 bg-muted/60 p-2 shadow-none">
          <div className="flex gap-1">
            <Input
              aria-label="Note title"
              value={note.title}
              onChange={(event) => updateNote(note.id, 'title', event.target.value)}
              className="h-8 border-dashed bg-card text-[13px] font-bold shadow-none md:text-[13px]"
            />
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label={`Remove note: ${note.title}`}
              onClick={() => removeNote(note.id)}
              className="text-muted-foreground"
            >
              <X />
            </Button>
          </div>
          <Textarea
            aria-label="Note text"
            value={note.text}
            placeholder="Write a note for the client"
            onChange={(event) => updateNote(note.id, 'text', event.target.value)}
            className="border-dashed bg-card text-[13px] shadow-none md:text-[13px]"
          />
        </Card>
      ))}
      <Button type="button" variant="outline" onClick={addNote} className="border-dashed border-input shadow-none">
        <Plus />
        Add note
      </Button>
    </>
  )
}
