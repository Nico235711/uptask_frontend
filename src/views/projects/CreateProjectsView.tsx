import { createProject } from "@/api/ProjectAPI";
import ProjectForm from "@/components/projects/ProjectForm";
import type { ProjectFormData } from "@/types/projects";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";
import { toast } from "react-toastify";

const initialValues: ProjectFormData = {
  projectName: "",
  clientName: "",
  description: "",
}

export default function CreateProjectsView() {
  const navigate = useNavigate()

  const { register, handleSubmit, formState: { errors } } = useForm({ defaultValues: initialValues })

  const { mutate } = useMutation({
    mutationFn: createProject,
    onSuccess: (response) => {
      toast.success(response)
      navigate("/")
    }
  })

  const handleSubmitForm = (formData: ProjectFormData) => mutate(formData)

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-4xl font-bold text-gray-800">Nuevo Proyecto</h1>
      <p className="text-lg text-gray-600">Llena el siguiente formulario para crear un nuevo proyecto</p>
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
            value="Crear Proyecto"
            className="bg-fuchsia-400 py-1 px-4 text-lg font-semibold text-white w-full"
          />
        </form>
      </div>
    </div>
  )
}
