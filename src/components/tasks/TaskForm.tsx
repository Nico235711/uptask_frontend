import type { TaskFormData } from "@/types/tasks"
import type { FieldErrors, UseFormRegister } from "react-hook-form"
import ErrorMessage from "../ErrorMessage"

type TaskFormProps = {
  register: UseFormRegister<TaskFormData>
  errors: FieldErrors<TaskFormData>
}

export default function TaskForm({ register, errors }: TaskFormProps) {
  return (
    <>
      <div className="mb-5 space-y-3">
        <label htmlFor="taskName" className="text-sm uppercase font-bold">
          Nombre de la Tarea
        </label>
        <input
          id="taskName"
          className="w-full p-3  border border-gray-200"
          type="text"
          placeholder="Nombre del Proyecto"
          {...register("taskName", {
            required: "El Titulo de la Tarea es obligatorio",
          })}
        />

        {errors.taskName && (
          <ErrorMessage>{errors.taskName.message}</ErrorMessage>
        )}
      </div>

      <div className="mb-5 space-y-3">
        <label htmlFor="description" className="text-sm uppercase font-bold">
          Descripción
        </label>
        <textarea
          id="description"
          className="w-full p-3  border border-gray-200"
          placeholder="Descripción del Proyecto"
          {...register("description", {
            required: "Una descripción de la tarea es obligatoria"
          })}
        />

        {errors.description && (
          <ErrorMessage>{errors.description.message}</ErrorMessage>
        )}
      </div>
    </>
  )
}