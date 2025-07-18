import { z } from "zod";

export const authSchema = z.object({
  email: z.string(),
  name: z.string(),
  password: z.string(),
  password_confirmation: z.string(),
  token: z.string(),
  current_password: z.string()
})

type Auth = z.infer<typeof authSchema>
export type UserLoginForm = Pick<Auth, "email" | "password">
export type UserRegistrationForm = Pick<Auth, "email" | "password" | "name" | "password_confirmation">

export type ConfirmToken = Pick<Auth, "token">
export type NewPasswordForm = Pick<Auth, "password" | "password_confirmation">
export type PasswordForm = Pick<Auth, "password">
export type ChangePasswordForm = Pick<Auth, "password" | "password_confirmation" | "current_password">
export type RequestConfirmationTokenForm = Pick<Auth, "email">
export type ForgotPasswordForm = Pick<Auth, "email">

