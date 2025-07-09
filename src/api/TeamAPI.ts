import { api } from "@/lib/axios"
import type { Project } from "@/types/projects"
import type { TeamMemberForm } from "@/types/team"
import { isAxiosError } from "axios"

type TeamAPI = {
  projectId: Project["_id"]
  formData: TeamMemberForm
}

export const findMemberByEmail = async ({ projectId, formData }: TeamAPI) => {
  try {
    const url = `/projects/${projectId}/team/find`
    const { data } = await api.post<string>(url, formData)
    return data
  } catch (error) {
    if (isAxiosError(error) && error.response) {
      throw new Error(error.response.data.message)
    }
  }
}