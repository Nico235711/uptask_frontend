import { z } from "zod";

export const teamSchema = z.object({
  email: z.string(),
  _id: z.string(),
  name: z.string(),
})

type TeamMember = z.infer<typeof teamSchema>
export type TeamMemberForm = Pick<TeamMember, "email">