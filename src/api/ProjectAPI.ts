import { api } from "@/lib/axios";
import { dashboardProjectSchema, projectSchema, type Project, type ProjectFormData } from "@/types/projects";
import { isAxiosError } from "axios";

export const createProject = async (formData: ProjectFormData) => {
  try {
    const { data } = await api.post<string>("/projects", formData)
    return data
  } catch (error) {
    if (isAxiosError(error) && error.response) {
      throw new Error(error.response.data.message)
    }
  }
}

export const getAllProjects = async () => {
  try {
    const { data } = await api("/projects")
    const result = dashboardProjectSchema.safeParse(data.data)
    if (result.success) return result.data
  } catch (error) {
    if (isAxiosError(error) && error.response) {
      throw new Error(error.response.data.message)
    }
  }
}

export const getProjectById = async (projectId: Project["_id"]) => {
  try {
    const url = `/projects/${projectId}`
    const { data } = await api(url)
    const result = projectSchema.safeParse(data.data)
    if (result.success) return result.data
  } catch (error) {
    if (isAxiosError(error) && error.response) {
      throw new Error(error.response.data.message)
    }
  }
}