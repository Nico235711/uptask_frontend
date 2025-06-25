import { getProjectById } from "@/api/ProjectAPI"
import ProjectForm from "@/components/projects/ProjectForm"
import { useQuery } from "@tanstack/react-query"
import { useForm } from "react-hook-form"
import { Link, Navigate, useParams } from "react-router"

export default function EditProjectView() {
  const params = useParams()
    const projectId = params.projectId!

  const { data, isLoading, isError } = useQuery({
    queryKey: ["editProject", projectId],
    queryFn: () => getProjectById(projectId)
  })
  const { register, handleSubmit, formState: { errors } } = useForm({ defaultValues: data })

  if (isLoading) return <p>Cargando...</p>
  if (isError) return <Navigate to="/404" />  

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-4xl font-bold text-gray-800"></h1>
      <p className="text-lg text-gray-600">Llena el siguiente formulario para crear un nuevo proyecto</p>
      <nav className="mt-2">
        <Link
          to="/"
          className="bg-purple-400 py-1 px-4 text-lg font-semibold text-white"
        >Volver a mis Proyectos</Link>
      </nav>
      <div>
        {/* <form
          className="bg-white p-12 rounded shadow mt-10"
          onSubmit={handleSubmit(handleSubmitForm)}
          noValidate
        >
          <ProjectForm register={register} errors={errors} /> */}
          <input
            type="submit"
            value="Editar Proyecto"
            className="bg-purple-400 py-1 px-4 text-lg font-semibold text-white w-full"
          />
        </form>
      </div>
    </div>
  )
}
