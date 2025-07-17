import { api } from "@/lib/axios";
import type { ChangePasswordForm } from "@/types/auth";
import type { UserProfileForm } from "@/types/user";
import { isAxiosError } from "axios";

export const updateProfile = async (formData: UserProfileForm) => {
  try {
    const url = "/auth/profile"
    const { data } = await api.put<string>(url, formData)
    return data
  } catch (error) {
    if (isAxiosError(error) && error.response) {
      throw new Error(error.response.data.message)
    }
  }
}

export const updateCurrentPassword = async (formData: ChangePasswordForm) => {
  try {
    const url = "/auth/update-password"
    const { data } = await api.post<string>(url, formData)
    return data
  } catch (error) {
    if (isAxiosError(error) && error.response) {
      throw new Error(error.response.data.message)
    }
  }
}