import { z } from "zod";
import { authSchema } from "./auth";

export const userSchema = authSchema.pick({
  name: true,
  email: true
}).extend({
  _id: z.string()
})
export type User = z.infer<typeof userSchema>
export type UserProfileForm = Pick<User, "name" | "email">