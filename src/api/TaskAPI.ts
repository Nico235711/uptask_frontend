import { api } from "@/lib/axios";
import type { Project } from "@/types/projects";
import { taskSchema, type Task, type TaskFormData } from "@/types/tasks";
import { isAxiosError } from "axios";

type TaskAPI = {
  formData: TaskFormData
  taskId: Task["_id"]
  projectId: Project["_id"]
}

export const createTask = async ({ formData, projectId }: Pick<TaskAPI, "formData" | "projectId">) => {
  try {
    const url = `/projects/${projectId}/tasks`
    const { data } = await api.post<string>(url, formData)
    return data
  } catch (error) {
    if (isAxiosError(error) && error.response) {
      throw new Error(error.response.data.message)
    }
  }
}

// export const getAllTasks = async () => {
//   try {
//     const { data } = await api("/tasks")
//     const result = dashboardTaskSchema.safeParse(data.data)
//     if (result.success) return result.data
//   } catch (error) {
//     if (isAxiosError(error) && error.response) {
//       throw new Error(error.response.data.message)
//     }
//   }
// }

export const getTaskById = async (taskId: Task["_id"]) => {
  try {
    const url = `/tasks/${taskId}`
    const { data } = await api(url)
    const result = taskSchema.safeParse(data.data)
    if (result.success) return result.data
  } catch (error) {
    if (isAxiosError(error) && error.response) {
      throw new Error(error.response.data .message)
    }
  }
}

export const updateTaskById = async ({ formData, taskId }: TaskAPI) => {
  try {
    const url = `/tasks/${taskId}`
    const { data } = await api.put<string>(url, formData)
    return data
  } catch (error) {
    if (isAxiosError(error) && error.response) {
      throw new Error(error.response.data.message)
    }
  }
}

export const deleteTaskById = async (taskId: Task["_id"]) => {
  try {
    const url = `/tasks/${taskId}`
    const { data } = await api.delete<string>(url)
    return data
  } catch (error) {
    if (isAxiosError(error) && error.response) {
      throw new Error(error.response.data.message)
    }
  }
}