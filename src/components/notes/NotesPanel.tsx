import type { Note } from "@/types/notes";
import NoteForm from "./NoteForm";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteNoteById } from "@/api/NoteAPI";
import { toast } from "react-toastify";
import { useLocation, useParams } from "react-router";

type NotesPanelProps = {
  notes: Note[]
}

export default function NotesPanel({ notes }: NotesPanelProps) {

  const params = useParams()
  const projectId = params.projectId!

  const { search } = useLocation()
  const queryParams = new URLSearchParams(search)
  const taskId = queryParams.get("taskId")!
  const queryClient = useQueryClient()
  const { mutate } = useMutation({
    mutationFn: deleteNoteById,
    onSuccess: (response) => {
      toast.success(response)
      queryClient.invalidateQueries({ queryKey: ["taskId", taskId] })
    },
    onError: (response) => {
      toast.error(response.message)
    }
  })
  const handleDeleteNote = (noteId: Note["_id"]) => {
    const data = { projectId, taskId, noteId }
    mutate(data)
  }

  return (
    <>
      <NoteForm />
      {notes.length ? (
        <>
          <p className='text-lg text-slate-500 mb-2'>Historial de notas:</p>
          <div className="h-28 overflow-y-scroll border-2 border-gray-300 rounded">
            {notes.map(log => (
              <div className="flex justify-between items-center" key={log._id}>
                <p className="text-lg">{log.content}. Creada por: {log.createdBy.name}</p>
                <button
                  type="button"
                  className="text-red-500 text-lg"
                  onClick={() => handleDeleteNote(log._id)}
                >Eliminar nota</button>
              </div>
            ))}
          </div>
        </>
      ) : null}
    </>
  )
}
