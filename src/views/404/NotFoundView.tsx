import { Link } from "react-router";

export default function NotFoundView() {

  return (
    <>
      <h1>Página en construcción...</h1>
      <nav className="mt-2">
        <Link
          to="/"
          className="bg-fuchsia-500 py-1 px-4 text-lg font-semibold text-white"
        >Volver a mis Proyectos</Link>
      </nav>

    </>)
}
