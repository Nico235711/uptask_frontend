import { z } from "zod";
import { userSchema } from "./user";

export const teamSchema = userSchema
export const teamSchemaArray = z.array(teamSchema)

export type TeamMember = z.infer<typeof teamSchema>
export type TeamMembers = z.infer<typeof teamSchemaArray>
export type TeamMemberForm = Pick<TeamMember, "email">