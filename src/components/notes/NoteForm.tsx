import type { NoteFormData } from "@/types/notes"
import { useForm } from "react-hook-form"
import ErrorMessage from "../ErrorMessage"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { createNote } from "@/api/NoteAPI"
import { useLocation, useParams } from "react-router"
import { toast } from "react-toastify"

const initialValues: NoteFormData = {
  content: ""
}

export default function NoteForm() {

  const { register, handleSubmit, reset, formState: { errors } } = useForm({ defaultValues: initialValues })

  const params = useParams()
  const projectId = params.projectId!
  const queryClient = useQueryClient()
  const { search } = useLocation()
  const queryParams = new URLSearchParams(search)
  const taskId = queryParams.get("taskId")!
  
  const { mutate } = useMutation({
    mutationFn: createNote,
    onSuccess: (response) => {
      toast.success(response)
      reset()
      queryClient.invalidateQueries({ queryKey: ["taskId", taskId] })
    },
    onError: (response) => {
      toast.error(response.message)
    }
  })
  const handleAddNote = (formData: NoteFormData) => {
    const data = { formData, projectId, taskId }
    mutate(data)
  }

  return (
    <form
      onSubmit={handleSubmit(handleAddNote)}
      noValidate
      className="space-y-3"
    >
      <div>
        <label
          htmlFor="content"
          className="font-bold"
        >Crear nota</label>
        <textarea
          id="content"
          className="resize-none w-full p-3 rounded border-2 border-gray-300 mb-3 field-sizing-content"
          {...register("content", {
            required: "El contenido es obligatorio"
          })}
        ></textarea>
        {errors.content && <ErrorMessage>{errors.content.message}</ErrorMessage>}
      </div>
      <input
        type="submit"
        value='Añadir nota'
        className="bg-fuchsia-500 hover:bg-fuchsia-700 w-full p-3 transition-all text-white font-black text-xl cursor-pointer"
      />
    </form>
  )
}
