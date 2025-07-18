import { api } from "@/lib/axios";
import type { ConfirmToken, ForgotPasswordForm, NewPasswordForm, PasswordForm, RequestConfirmationTokenForm, UserLoginForm, UserRegistrationForm } from "@/types/auth";
import { userSchema } from "@/types/user";
import { isAxiosError } from "axios";

type AuthAPI = {
  formData: NewPasswordForm
  token: ConfirmToken["token"]
  
}

export const createAccount = async (formData: UserRegistrationForm) => {
  try {
    const url = "/auth/create-account"
    const { data } = await api.post<string>(url, formData)
    return data
  } catch (error) {
    if (isAxiosError(error) && error.response) {
      throw new Error(error.response.data.message)
    }
  }
}

export const confirmAccount = async (formData: ConfirmToken) => {
  try {
    const url = "/auth/confirm-account"
    const { data } = await api.post<string>(url, formData)
    return data
  } catch (error) {
    if (isAxiosError(error) && error.response) {
      throw new Error(error.response.data.message)
    }
  }
}

export const requestConfirmationToken = async (formData: RequestConfirmationTokenForm) => {
  try {
    const url = "/auth/request-token"
    const { data } = await api.post<string>(url, formData)
    return data
  } catch (error) {
    if (isAxiosError(error) && error.response) {
      throw new Error(error.response.data.message)
    }
  }
}

export const login = async (formData: UserLoginForm) => {
  try {
    const url = "/auth/login"
    const { data } = await api.post<string>(url, formData)
    localStorage.setItem("token", data)
    return data
  } catch (error) {
    if (isAxiosError(error) && error.response) {
      throw new Error(error.response.data.message)
    }
  }
}

export const forgotPassword = async (formData: ForgotPasswordForm) => {
  try {
    const url = "/auth/forgot-password"
    const { data } = await api.post<string>(url, formData)
    return data
  } catch (error) {
    if (isAxiosError(error) && error.response) {
      throw new Error(error.response.data.message)
    }
  }
}

export const validateToken = async (formData: ConfirmToken) => {
  try {
    const url = "/auth/validate-token"
    const { data } = await api.post<string>(url, formData)
    return data
  } catch (error) {
    if (isAxiosError(error) && error.response) {
      throw new Error(error.response.data.message)
    }
  }
}

export const updatePassword = async ({ formData, token }: AuthAPI) => {
  try {
    const url = `/auth/update-password/${token}`
    const { data } = await api.post<string>(url, formData)
    return data
  } catch (error) {
    if (isAxiosError(error) && error.response) {
      throw new Error(error.response.data.message)
    }
  }
}

export const getAuthenticatedUser = async () => {
  try {
    const url = `/auth/user`
    const { data } = await api(url)
    const result = userSchema.safeParse(data)
    if (result.success) return result.data
  } catch (error) {
    if (isAxiosError(error) && error.response) {
      throw new Error(error.response.data.message)
    }
  }
}

export const checkPassword = async (formData: PasswordForm) => { 
  try {
    const url = `/auth/check-password`
    const { data } = await api.post<string>(url, formData)
    return data
  } catch (error) {
    if (isAxiosError(error) && error.response) {
      throw new Error(error.response.data.message)
    }
  }
}