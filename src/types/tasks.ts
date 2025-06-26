import { z } from "zod";

export const taskStatusSchema = z.enum([ "pending", "onHold", "inProgress", "underReview", "completed" ])

export const taskSchema = z.object({
  _id: z.string(),
  taskName: z.string(),
  description: z.string(),
  project: z.string(),
  status: taskStatusSchema
})

export type Task = z.infer<typeof taskSchema>
export type TaskFormData = Pick<Task, "taskName" | "description">
