import { updateProjectById } from "@/api/ProjectAPI";
import ProjectForm from "@/components/projects/ProjectForm";
import type { Project, ProjectFormData } from "@/types/projects";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";
import { toast } from "react-toastify";

type EditProjectFormProps = {
  data: ProjectFormData
  projectId: Project["_id"]
}

export default function EditProjectForm({ data, projectId }: EditProjectFormProps) {
  const navigate = useNavigate()

  const { register, handleSubmit, formState: { errors } } = useForm({ defaultValues: data })
  const queryClient = useQueryClient()

  const { mutate } = useMutation({
    mutationFn: updateProjectById,
    onSuccess: (response) => {
      toast.success(response)
      queryClient.invalidateQueries({ queryKey: ["editProject", projectId] })
      navigate("/")
    },
    onError: (response) => {
      toast.error(response.message)
    },
  })

  const handleSubmitForm = (formData: ProjectFormData) => {
    const data = {
      formData,
      projectId
    }
    mutate(data)
  }

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-4xl font-bold text-gray-800">Editar Proyecto</h1>
      <p className="text-lg text-gray-600">Llena el siguiente formulario para editar el proyecto</p>
      <nav className="mt-2">
        <Link
          to="/"
          className="bg-fuchsia-400 py-1 px-4 text-lg font-semibold text-white"
        >Volver a mis Proyectos</Link>
      </nav>
      <div>
        <form
          className="bg-white p-12 rounded shadow mt-10"
          onSubmit={handleSubmit(handleSubmitForm)}
          noValidate
        >
          <ProjectForm register={register} errors={errors} />
          <input
            type="submit"
            value="Guardar Cambios"
            className="bg-fuchsia-400 hover:bg-fuchsia-500 transition-all py-1 px-4 text-lg font-semibold text-white w-full"
          />
        </form>
      </div>
    </div>
  )
}
