import { api } from "@/lib/axios";
import type { Project } from "@/types/projects";
import { taskSchema, type Task, type TaskFormData } from "@/types/tasks";
import { isAxiosError } from "axios";

type TaskAPI = {
  formData: TaskFormData
  taskId: Task["_id"]
  status: Task["status"]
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

export const getTaskById = async ({ projectId, taskId }: Pick<TaskAPI, "projectId" | "taskId">)  => {
  try {
    const url = `/projects/${projectId}/tasks/${taskId}`
    const { data } = await api(url)    
    const result = taskSchema.safeParse(data.data)    
    if (result.success) return result.data
  } catch (error) {
    if (isAxiosError(error) && error.response) {
      throw new Error(error.response.data.message)
    }
  }
}

export const updateTaskById = async ({ formData, projectId, taskId }: Pick<TaskAPI, "formData" | "projectId" | "taskId">) => {
  try {
    const url = `/projects/${projectId}/tasks/${taskId}`
    const { data } = await api.put<string>(url, formData)
    return data
  } catch (error) {
    if (isAxiosError(error) && error.response) {
      throw new Error(error.response.data.message)
    }
  }
}

export const deleteTaskById = async ({ projectId, taskId }: Pick<TaskAPI, "projectId" | "taskId">) => {
  try {
    const url = `/projects/${projectId}/tasks/${taskId}`
    const { data } = await api.delete<string>(url)
    return data
  } catch (error) {
    if (isAxiosError(error) && error.response) {
      throw new Error(error.response.data.message)
    }
  }
}

export const updateTaskStatus = async ({ projectId, taskId, status }: Pick<TaskAPI, "projectId" | "taskId" | "status">) => {
  try {
    const url = `/projects/${projectId}/tasks/${taskId}/status`
    const { data } = await api.post<string>(url, { status })
    return data
  } catch (error) {
    if (isAxiosError(error) && error.response) {
      throw new Error(error.response.data.message)
    }
  }
}