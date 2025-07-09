import Logo from "@/components/Logo"
import Navbar from "@/components/Navbar"
import { useAuth } from "@/hooks/useAuth"
import { Link, Navigate, Outlet } from "react-router"
import { ToastContainer } from "react-toastify"

const year = new Date().getFullYear()

export default function AppLayout() {
  const { data, isError, isLoading } = useAuth()
  
  if (isLoading) return <p>Cargando...</p>
  if (isError) return <Navigate to={"/auth/login"} />
  
  if (data) return (
    <>
      <header className="bg-gray-800 p-10">
        <div className="max-w-6xl mx-auto flex flex-col items-center lg:flex-row lg:justify-between">
          <div className="w-64">
            <Link to={"/"}>
              <Logo />
            </Link>
          </div>
          <div>
            <Navbar user={data} />
          </div>
        </div>
      </header>
      <main className="max-w-6xl mx-auto p-20">
        <Outlet />
      </main>
      <footer className="bg-gray-800 p-10">
        <p className="text-lg text-white text-center">UpTask - MERN. Todos los derechos reservados {year}</p>
      </footer>
      <ToastContainer
        pauseOnFocusLoss={false} 
        pauseOnHover={false}
        autoClose={2000}
      />
    </>
  )
}
