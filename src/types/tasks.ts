import { z } from "zod";
import { userSchema } from "./user";

export const taskStatusSchema = z.enum([ "pending", "onHold", "inProgress", "underReview", "completed" ])
export type TaskStatus = z.infer<typeof taskStatusSchema>

export const taskSchema = z.object({
  _id: z.string(),
  taskName: z.string(),
  description: z.string(),
  project: z.string(),
  status: taskStatusSchema,
  // completedBy: userSchema.or(z.null()),
  updatedAt: z.string(),
  createdAt: z.string(),
})

export type Task = z.infer<typeof taskSchema>
export type TaskFormData = Pick<Task, "taskName" | "description">
