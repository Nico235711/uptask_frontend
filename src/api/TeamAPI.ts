import { api } from "@/lib/axios"
import type { Project } from "@/types/projects"
import { teamSchema, teamSchemaArray, type TeamMember, type TeamMemberForm } from "@/types/team"
import { isAxiosError } from "axios"

type TeamAPI = {
  projectId: Project["_id"]
  formData: TeamMemberForm
  memberId: TeamMember["_id"]
}

export const findMemberByEmail = async ({ projectId, formData }: Pick<TeamAPI, "projectId" | "formData">) => {
  try {
    const url = `/projects/${projectId}/team/find`
    const { data } = await api.post(url, formData)
    const result = teamSchema.safeParse(data)
    if (result.success) return data
  } catch (error) {
    if (isAxiosError(error) && error.response) {
      throw new Error(error.response.data.message)
    }
  }
}

export const addTeamMemberById = async ({ projectId, memberId }: Pick<TeamAPI, "projectId" | "memberId">) => {
  try {
    const url = `/projects/${projectId}/team`
    const { data } = await api.post<string>(url, { memberId })
    return data
  } catch (error) {
    if (isAxiosError(error) && error.response) {
      throw new Error(error.response.data.message)
    }
  }
}

export const getTeamMembers = async (projectId: Project["_id"]) => {
  try {
    const url = `/projects/${projectId}/team`
    const { data } = await api(url)
    const result = teamSchemaArray.safeParse(data)
    if (result.success) return result.data
  } catch (error) {
    if (isAxiosError(error) && error.response) {
      throw new Error(error.response.data.message)
    }
  }
}

export const deleteTeamMemberById = async ({ projectId, memberId }: Pick<TeamAPI, "projectId" | "memberId">) => {
  try {
    const url = `/projects/${projectId}/team/${memberId}`
    const { data } = await api.delete<string>(url)
    return data
  } catch (error) {
    if (isAxiosError(error) && error.response) {
      throw new Error(error.response.data.message)
    }
  }
}