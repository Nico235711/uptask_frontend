import { confirmAccount } from "@/api/AuthAPI";
import type { ConfirmToken } from "@/types/auth";
import { PinInput, PinInputField, } from "@chakra-ui/pin-input";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { toast } from "react-toastify";

export default function ConfirmAccountView() {
  const [token, setToken] = useState<ConfirmToken["token"]>("")
  const navigate = useNavigate()
  const { mutate } = useMutation({
    mutationFn: confirmAccount,
    onSuccess: (response) => {
      toast.success(response)
      navigate("/auth/login")
    },
    onError: (response) => {
      toast.error(response.message)
    }
  })

  const handleChange = (token: ConfirmToken["token"]) => setToken(token)
  const handleComplete = (token: ConfirmToken["token"]) => mutate({ token })

  return (
    <>
      <h1 className="text-5xl font-black text-white">Confirma tu Cuenta</h1>
      <p className="text-2xl font-light text-white mt-5">
        Ingresa el código que recibiste {''}
        <span className=" text-fuchsia-500 font-bold"> por e-mail</span>
      </p>
      <form
        className="space-y-8 p-10 bg-white mt-10"
      >
        <label
          className="font-normal text-2xl text-center block"
        >Código de 6 dígitos</label>
        <div className="flex justify-center gap-5">
          <PinInput
            value={token}
            onChange={handleChange}
            onComplete={handleComplete}
          >
            <PinInputField className="size-10 p-3 border-2 border-gray-300 placeholder-white rounded-lg" />
            <PinInputField className="size-10 p-3 border-2 border-gray-300 placeholder-white rounded-lg" />
            <PinInputField className="size-10 p-3 border-2 border-gray-300 placeholder-white rounded-lg" />
            <PinInputField className="size-10 p-3 border-2 border-gray-300 placeholder-white rounded-lg" />
            <PinInputField className="size-10 p-3 border-2 border-gray-300 placeholder-white rounded-lg" />
            <PinInputField className="size-10 p-3 border-2 border-gray-300 placeholder-white rounded-lg" />
          </PinInput>
        </div>

      </form>

      <nav className="mt-10 flex flex-col space-y-4">
        <Link
          to='/auth/request-token'
          className="text-center text-gray-300 font-normal"
        >
          Solicitar un nuevo Código
        </Link>
      </nav>

    </>
  )
}