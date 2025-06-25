import { Link } from "react-router";

export default function ProjectDetailsView() {

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-4xl font-bold text-gray-800">Nuevo Proyecto</h1>
      <p className="text-lg text-gray-600">Llena el siguiente formulario para crear un nuevo proyecto</p>
      <nav className="mt-2">
        <Link
          to="/"
          className="bg-purple-400 py-1 px-4 text-lg font-semibold text-white"
        >Volver a mis Proyectos</Link>
      </nav>
    </div>
  )
}
