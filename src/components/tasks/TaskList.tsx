import type { Project } from "@/types/projects"
import TaskCard from "./TaskCard"
import { statusTranslations } from "@/locales/es"
import type { User } from "@/types/user"

type TaskListProps = {
  tasks: Project["tasks"]
  managerId: Project["manager"]
  userId: User["_id"]
}

type TaskStatusGroup = {
  [k: string]: Project["tasks"]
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

  const groupedTasks = tasks.reduce((acc, task) => {
    let currentGroup = acc[task.status] ? [...acc[task.status]] : [];
    currentGroup = [...currentGroup, task]
    return { ...acc, [task.status]: currentGroup };
  }, initialStatusGroup);

  return (
    <>
      <h2 className="text-5xl font-black my-10">Tareas</h2>

      <div className='grid gap-5 md:grid-cols-2 lg:grid-cols-3'>
        {Object.entries(groupedTasks).map(([status, tasks]) => (
          <div key={status} className=''>
            <h3
              className={`${taskStatusClasses[status]} bg-white py-2 text-center text-lg`}
            >{statusTranslations[status]}</h3>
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
      </div>
    </>
  )
}
