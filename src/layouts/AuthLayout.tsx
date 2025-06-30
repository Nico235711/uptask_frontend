import Logo from "@/components/Logo";
import { Outlet } from "react-router";
import { ToastContainer } from "react-toastify";

export default function AuthLayout() {

  return (
    <>
      <div className="bg-gray-900 min-h-screen">
        <div className="py-10 lg:py-20 mx-auto w-[500px]">
          <Logo />
          <div className="my-10">
            <Outlet />
          </div>
        </div>
      </div>
      <ToastContainer
        pauseOnFocusLoss={false}
        pauseOnHover={false}
        autoClose={2000}
      />
    </>
  )
}
