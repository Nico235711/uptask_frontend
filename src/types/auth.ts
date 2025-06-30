import { z } from "zod";

export const authSchema = z.object({
  email: z.string(),
  password: z.string(),
  name: z.string(),
  password_confirmation: z.string()
})

type Auth = z.infer<typeof authSchema>
export type UserLoginForm = Pick<Auth, "email" | "password">
export type UserRegistrationForm = Pick<Auth, "email" | "password" | "name" | "password_confirmation">
