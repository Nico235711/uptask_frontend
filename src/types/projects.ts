import { z } from "zod";
import { taskProjectSchema } from "./tasks";
import { userSchema } from "./user";

export const projectSchema = z.object({
  _id: z.string(),
  projectName: z.string(),
  clientName: z.string(),
  description: z.string(),
  tasks: z.array(taskProjectSchema),
  manager: z.string(userSchema.pick({_id: true})),
  team: z.array(z.string(userSchema.pick({_id: true})))
})

export const editProjectSchema = projectSchema.pick({
  projectName: true,
  clientName: true,
  description: true,
})

export const dashboardProjectSchema = z.array(
  projectSchema.pick({
    _id: true,
    projectName: true,
    clientName: true,
    description: true,
    manager: true,
  })
)

export type Project = z.infer<typeof projectSchema>
export type ProjectFormData = Pick<Project, "projectName" | "clientName" | "description">
