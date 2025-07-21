import { getFullProjectById } from "@/api/ProjectAPI";
import AddTaskModal from "@/components/tasks/AddTaskModal";
import EditTaskData from "@/components/tasks/EditTaskData";
import TaskList from "@/components/tasks/TaskList";
import TaskModalDetails from "@/components/tasks/TaskModalDetails";
import { useAuth } from "@/hooks/useAuth";
import { isManager } from "@/utils/policies";
import { useQuery } from "@tanstack/react-query";
import { Link, Navigate, useNavigate, useParams } from "react-router";

export default function ProjectDetailsView() {
  const params = useParams()
  const projectId = params.projectId!
  
  const navigate = useNavigate()
  const { data: user, isLoading: authLoading } = useAuth()

  const { data, isLoading, isError } = useQuery({
    queryKey: ["projectId", projectId],
    queryFn: () => getFullProjectById(projectId),
    retry: false
  })

  if (isLoading && authLoading) return <p>Cargando...</p>
  if (isError) return <Navigate to="/404" />
  if (data && user) return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-4xl font-bold text-gray-800">{data.projectName}</h1>
      <p className="text-lg text-gray-600">{data.description}</p>
      <nav className="mt-2 space-x-3">
        <Link
          to="/"
          className="bg-fuchsia-500 hover:bg-fuchsia-600 transition-all py-1 px-4 text-lg font-semibold text-white"
        >Volver a mis Proyectos</Link>
        {isManager(data.manager, user._id) && (
          <>
            <button
              type="button"
              className="bg-fuchsia-500 hover:bg-fuchsia-600 transition-all py-0.5 px-4 text-lg font-semibold text-white cursor-pointer"
              onClick={() => navigate("?newTask=true")}
            >
              Agregar Tarea
            </button>
            <Link
              to={`/projects/${projectId}/team`}
              className="bg-fuchsia-500 hover:bg-fuchsia-600 transition-all py-1 px-4 text-lg font-semibold text-white"
            >Ver colaboradores</Link>
          </>
        )}
      </nav>
      <TaskList
        tasks={data.tasks} 
        managerId={data.manager} 
        userId={user._id} 
      />
      <AddTaskModal />
      <EditTaskData />
      <TaskModalDetails projectId={projectId} />
    </div>
  )
}
