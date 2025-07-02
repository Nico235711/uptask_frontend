import { api } from "@/lib/axios";
import type { ConfirmToken, ForgotPasswordForm, RequestConfirmationTokenForm, UserLoginForm, UserRegistrationForm } from "@/types/auth";
import { isAxiosError } from "axios";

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