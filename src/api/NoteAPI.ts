import { api } from "@/lib/axios";
import type { NoteFormData } from "@/types/notes";
import type { Project } from "@/types/projects";
import type { Task } from "@/types/tasks";
import { isAxiosError } from "axios";

type NoteAPI = {
  formData: NoteFormData
  projectId: Project["_id"]
  taskId: Task["_id"]
}

export const createNote = async ({ formData, projectId, taskId }: NoteAPI) => {
  try {
    const url = `/projects/${projectId}/tasks/${taskId}/notes`
    const { data } = await api.post<string>(url, formData)
    return data
  } catch (error) {
    if (isAxiosError(error) && error.response) {
      throw new Error(error.response.data.message)
    }
  }
}