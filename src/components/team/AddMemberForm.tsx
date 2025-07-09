import { findMemberByEmail } from "@/api/TeamAPI";
import type { TeamMemberForm } from "@/types/team";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router";
import { toast } from "react-toastify";
import ErrorMessage from "../ErrorMessage";

const initialValues: TeamMemberForm = {
  email: ''
}

export default function AddMemberForm() {
  const params = useParams()
  const projectId = params.projectId!

  const navigate = useNavigate()
  const { register, handleSubmit, reset, formState: { errors } } = useForm({ defaultValues: initialValues })

  const { data, mutate } = useMutation({
    mutationFn: findMemberByEmail,
    onSuccess: (response) => {
      toast.success(response)
      reset()
      // queryClient.invalidateQueries({ queryKey: ["editProject", projectId] })
      navigate(`/projects/${projectId}/team`)
    },
    onError: (response) => {
      toast.error(response.message)
    }
  })

  const handleSearchUser = async (formData: TeamMemberForm) => {
    const data = {
      projectId,
      formData
    }
    mutate(data)
  }

  return (
    <>
      <form
        className="mt-10 space-y-5"
        onSubmit={handleSubmit(handleSearchUser)}
        noValidate
      >
        <div className="flex flex-col gap-3">
          <label
            className="font-normal text-2xl"
            htmlFor="name"
          >E-mail de Usuario</label>
          <input
            id="name"
            type="text"
            placeholder="E-mail del usuario a Agregar"
            className="w-full p-3  border-gray-300 border"
            {...register("email", {
              required: "El Email es obligatorio",
              pattern: {
                value: /\S+@\S+\.\S+/,
                message: "E-mail no válido",
              },
            })}
          />
          {errors.email && (
            <ErrorMessage>{errors.email.message}</ErrorMessage>
          )}
        </div>

        <input
          type="submit"
          className=" bg-fuchsia-600 hover:bg-fuchsia-700 w-full p-3  text-white font-black  text-xl cursor-pointer"
          value='Buscar Usuario'
        />
      </form>
    </>
  )
}