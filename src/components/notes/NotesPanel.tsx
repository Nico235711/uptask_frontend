import type { Note } from "@/types/notes";
import NoteForm from "./NoteForm";
import { formatDate } from "@/utils/formatDate";

type NotesPanelProps = {
  notes: Note[]
}

export default function NotesPanel({ notes }: NotesPanelProps) {

  return (
    <>
      <NoteForm />
      {notes.length ? (
        <>
          <p className='text-lg text-slate-500 mb-2'>Historial de notas:</p>
          <div className="h-28 overflow-y-scroll border-2 border-gray-300 rounded">
            {notes.map(log => (
              <details
                className='text-lg text-slate-500 space-y-2'
                key={log._id}
              >
                <summary className="pl-5">Creada por: {log.createdBy.name} el {formatDate(log.createdAt)}</summary>
                <p className="pl-5">{log.content}</p>
              </details>
            ))}
          </div>
        </>
      ) : null}
    </>
  )
}
