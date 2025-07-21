import { Link } from "react-router";

export default function NotFoundView() {

  return (
    <>
      <h1 className="text-white text-4xl text-center">Página no encontrada 😢</h1>
      <p className="mt-5 text-center">
        <Link
          to="/"
          className="text-fuchsia-500 py-1 px-4 text-lg font-semibold"
        >Volver a mis Proyectos</Link>
      </p>

    </>)
}
