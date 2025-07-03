import { login } from "@/api/AuthAPI";
import ErrorMessage from "@/components/ErrorMessage";
import type { UserLoginForm } from "@/types/auth";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";
import { toast } from "react-toastify";

const initialValues: UserLoginForm = {
  email: '',
  password: '',
}

export default function LoginView() {
  const { register, handleSubmit, reset, formState: { errors } } = useForm({ defaultValues: initialValues })

  const navigate = useNavigate()
  const { mutate } = useMutation({
    mutationFn: login,
    onSuccess: (response) => {
      setTimeout(() => {
        toast.success(response)
      }, 100);
      reset()
      navigate("/")
    },
    onError: (response) => {
      toast.error(response.message)
    }
  })

  const handleLogin = (formData: UserLoginForm) => mutate(formData)

  return (
    <>
      <h1 className="text-5xl font-black text-white">Iniciar sesión</h1>
      <p className="text-2xl font-light text-white mt-5">
        Ingresa tu email y contraseña para {''}
        <span className=" text-fuchsia-500 font-bold"> continuar</span>
      </p>
      <form
        onSubmit={handleSubmit(handleLogin)}
        className="space-y-8 p-10 mt-10 bg-white"
        noValidate
      >
        <div className="flex flex-col gap-5">
          <label
            className="font-normal text-2xl"
          >Email</label>

          <input
            id="email"
            type="email"
            placeholder="Ej: correo@correo.com"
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

        <div className="flex flex-col gap-5">
          <label
            className="font-normal text-2xl"
          >Password</label>

          <input
            type="password"
            placeholder="Ej: 123456"
            className="w-full p-3  border-gray-300 border"
            {...register("password", {
              required: "El Password es obligatorio",
            })}
          />
          {errors.password && (
            <ErrorMessage>{errors.password.message}</ErrorMessage>
          )}
        </div>

        <input
          type="submit"
          value='Iniciar Sesión'
          className="bg-fuchsia-600 hover:bg-fuchsia-700 w-full p-3  text-white font-black  text-xl cursor-pointer transition-all"
        />
      </form>
      <nav className="mt-10 space-y-3">
        <p className="text-center text-white">¿No tienes cuenta? Crea una {""}
          <Link
            to={"/auth/register"}
            className="text-fuchsia-600 hover:underline"
          >aquí</Link>
        </p>
        <p className="text-center text-white">¿Olvidaste tu contraseña? Crea un nueva {""}
          <Link
            to={"/auth/forgot-password"}
            className="text-fuchsia-600 hover:underline"
          >aquí</Link>
        </p>
      </nav>
    </>
  )
}