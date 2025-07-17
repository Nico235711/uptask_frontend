import { api } from "@/lib/axios";
import type { Note, NoteFormData } from "@/types/notes";
import type { Project } from "@/types/projects";
import type { Task } from "@/types/tasks";
import { isAxiosError } from "axios";

type NoteAPI = {
  formData: NoteFormData
  projectId: Project["_id"]
  taskId: Task["_id"]
  noteId: Note["_id"]
}

export const createNote = async ({ formData, projectId, taskId }: Pick<NoteAPI, "projectId" | "taskId" | "formData">) => {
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

export const deleteNoteById = async ({ projectId, taskId, noteId }: Pick<NoteAPI, "projectId" | "taskId" | "noteId">) => {
  try {
    const url = `/projects/${projectId}/tasks/${taskId}/notes/${noteId}`
    const { data } = await api.delete<string>(url)
    return data
  } catch (error) {
    if (isAxiosError(error) && error.response) {
      throw new Error(error.response.data.message)
    }
  }
}