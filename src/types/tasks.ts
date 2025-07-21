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
  completedBy: z.array(z.object({
    _id: z.string(),
    user: userSchema,
    status: taskStatusSchema
  })),
  notes: z.array(z.object({
    _id: z.string(),
    content: z.string(),
    createdBy: userSchema,
    task: z.string(),
    createdAt: z.string() 
  })),
  updatedAt: z.string(),
  createdAt: z.string(),
})

export const taskProjectSchema = taskSchema.pick({
  _id: true,
  taskName: true,
  description: true,
  status: true,
})

export type Task = z.infer<typeof taskSchema>
export type TaskProject = z.infer<typeof taskProjectSchema>
export type TaskFormData = Pick<Task, "taskName" | "description">
