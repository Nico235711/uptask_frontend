import { getAuthenticatedUser } from "@/api/AuthAPI"
import { useQuery } from "@tanstack/react-query"

export const useAuth = () => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["user"],
    queryFn: getAuthenticatedUser,
    retry: 1,
    refetchOnWindowFocus: false
  })

  return { data, isLoading, isError }
}
