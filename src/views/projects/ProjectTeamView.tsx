import AddMemberModal from "@/components/team/AddMemberModal";
import { Link, useNavigate, useParams } from "react-router";

export default function ProjectTeamView() {

  const navigate = useNavigate()
  const params = useParams()
  const projectId = params.projectId!

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-4xl font-bold text-gray-800">Administrar Equipo</h1>
      <p className="text-lg text-gray-600">Administrar el equipo del proyecto</p>
      <nav className="mt-2 space-x-3">
        <Link
          to={`/projects/${projectId}`}
          className="bg-fuchsia-500 hover:bg-fuchsia-600 transition-all py-1 px-4 text-lg font-semibold text-white"
        >Volver a mis tareas</Link>
        <button
          type="button"
          className="bg-fuchsia-500 hover:bg-fuchsia-600 transition-all py-0.5 px-4 text-lg font-semibold text-white cursor-pointer"
          onClick={() => navigate("?addMember=true")}
        >
          Agregar colaborador
        </button>
      </nav>
      <AddMemberModal />
    </div>
  )
}
