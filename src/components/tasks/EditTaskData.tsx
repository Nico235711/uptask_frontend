import { getTaskById } from "@/api/TaskAPI"
import { useQuery } from "@tanstack/react-query"
import { Navigate, useLocation, useParams } from "react-router"
import EditTaskModal from "./EditTaskModal"

export default function EditTaskData() {

  const params = useParams()
  const projectId = params.projectId!  

  const { search } = useLocation()
  const queryParams = new URLSearchParams(search)
  const taskId = queryParams.get("editTask")!  

  const { data, isLoading, isError } = useQuery({
    queryKey: ["taskId", taskId],
    queryFn: () => getTaskById({ projectId, taskId }),
    enabled: !!taskId
  })

  if (isLoading) return <p>Cargando...</p>
  if (isError) return <Navigate to="/404" />
  if (data) return (
    <EditTaskModal
      data={data}
      taskId={taskId} 
      projectId={projectId} 
    />
  )
}
