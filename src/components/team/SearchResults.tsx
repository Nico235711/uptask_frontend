import { addTeamMemberById } from "@/api/TeamAPI"
import type { Project } from "@/types/projects"
import type { TeamMember } from "@/types/team"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "react-toastify"

type SearchResultsProps = {
  user: TeamMember
  projectId: Project["_id"]
  handleResetData: () => void
}

export default function SearchResults({ user, projectId, handleResetData }: SearchResultsProps) {

  const queryClient = useQueryClient()
  const { mutate } = useMutation({
    mutationFn: addTeamMemberById,
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ["projectTeam", projectId] })
      toast.success(response)
      handleResetData()
    },
    onError: (response) => {
      toast.error(response.message)
    },
  })
  const handleAddTeamMember = (memberId: TeamMember["_id"]) => {
    const data = { memberId, projectId }
    mutate(data)
  }

  return (
    <>
      <p className="text-lg text-center">Resultados:</p>
      <div className="mt-5 text-center space-y-3">
        <p className="text-lg">Usuario: {user.name}</p>
        <button
          type="button"
          className="text-fuchsia-500 hover:bg-fuchsia-100 transition-all text-lg py-1 px-3 font-semibold cursor-pointer"
          onClick={() => handleAddTeamMember(user._id)}
        >Agregar al equipo</button>
      </div>
    </>
  )
}
