import { z } from "zod";

export const taskSchema = z.object({
  _id: z.string(),
  taskName: z.string(),
  description: z.string(),
})

export type Task = z.infer<typeof taskSchema>
export type TaskFormData = Pick<Task, "taskName" | "description">
