import type { Project } from "@/types/projects";
import type { User } from "@/types/user";

export const isManager = (managerId: Project["manager"], userId: User["_id"]) => {
  return managerId === userId
}