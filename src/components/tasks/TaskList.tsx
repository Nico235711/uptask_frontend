import type { Project } from "@/types/projects"
import TaskCard from "./TaskCard"
import { statusTranslations } from "@/locales/es"
import type { User } from "@/types/user"
import DropTask from "./DropTask"
import { DndContext, MouseSensor, TouchSensor, useSensor, useSensors, type DragEndEvent } from "@dnd-kit/core"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { updateTaskStatus } from "@/api/TaskAPI"
import { toast } from "react-toastify"
import { useParams } from "react-router"
import type { TaskProject, TaskStatus } from "@/types/tasks"

type TaskListProps = {
  tasks: TaskProject[]
  managerId: Project["manager"]
  userId: User["_id"]
}

type TaskStatusGroup = {
  [k: string]: TaskProject[]
}

const initialStatusGroup: TaskStatusGroup = {
  pending: [],
  onHold: [],
  inProgress: [],
  underReview: [],
  completed: [],
}

const taskStatusClasses: { [k: string]: string } = {
  pending: "border-b-4 border-b-yellow-400",         // Pendiente
  onHold: "border-b-4 border-b-orange-500",          // En pausa
  inProgress: "border-b-4 border-b-blue-500",        // En progreso
  underReview: "border-b-4 border-b-violet-500",     // En revisión
  completed: "border-b-4 border-b-green-500",        // Completada
  cancelled: "border-b-4 border-b-red-500",          // Cancelada
}

export default function TaskList({ tasks, userId, managerId }: TaskListProps) {

  const params = useParams()
  const projectId = params.projectId!
  const queryClient = useQueryClient()
  const { mutate } = useMutation({
    mutationFn: updateTaskStatus,
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ["projectId", projectId] })
      // queryClient.invalidateQueries({ queryKey: ["taskId", taskId] })
      toast.success(response)
    },
    onError: (response) => {
      toast.error(response.message)
    },
  })

  const groupedTasks = tasks.reduce((acc, task) => {
    let currentGroup = acc[task.status] ? [...acc[task.status]] : [];
    currentGroup = [...currentGroup, task]
    return { ...acc, [task.status]: currentGroup };
  }, initialStatusGroup);

  const mouseSensor = useSensor(MouseSensor, {
    activationConstraint: {
      distance: 10,
    },
  });

  const touchSensor = useSensor(TouchSensor, {
    activationConstraint: {
      delay: 250,
      tolerance: 5,
    },
  });
  const sensors = useSensors(mouseSensor, touchSensor)
  const handleDragEnd = (e: DragEndEvent) => {
    const { over, active } = e
    if (over && over.id) {
      const taskId = active.id.toString()
      const status = over.id as TaskStatus
      mutate({ projectId, taskId, status })
      queryClient.setQueryData(["projectId", projectId], (prevData: Project) => {
        console.log(prevData);
        
        const updatedTasks = prevData.tasks.map((task: TaskProject) => {
          if (task._id === taskId) {
            return {
              ...task, 
              status
            }
          }
          return task
        })
        return {
          ...prevData,
          tasks: updatedTasks
        }
      })
    }
  }

  return (
    <>
      <h2 className="text-5xl font-black my-10">Tareas</h2>

      <div className='grid gap-5 md:grid-cols-2 lg:grid-cols-3'>
        <DndContext
          sensors={sensors}
          onDragEnd={handleDragEnd}
        >
          {Object.entries(groupedTasks).map(([status, tasks]) => (
            <div key={status} className=''>
              <h3
                className={`${taskStatusClasses[status]} bg-white py-2 text-center text-lg`}
              >{statusTranslations[status]}</h3>
              <DropTask status={status} />
              <ul className='mt-5 space-y-5'>
                {tasks.length === 0 ? (
                  <li className="text-gray-500 text-center pt-3">No Hay tareas</li>
                ) : (
                  tasks.map(task => (
                    <TaskCard
                      key={task._id}
                      task={task}
                      managerId={managerId}
                      userId={userId}
                    />)
                  )
                )}
              </ul>
            </div>
          ))}
        </DndContext>
      </div>
    </>
  )
}
