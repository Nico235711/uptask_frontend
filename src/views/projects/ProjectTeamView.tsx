import { deleteTeamMemberById, getTeamMembers } from "@/api/TeamAPI";
import AddMemberModal from "@/components/team/AddMemberModal";
import { Menu, MenuButton, MenuItem, MenuItems, Transition } from "@headlessui/react";
import { EllipsisVerticalIcon } from "@heroicons/react/20/solid";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Fragment } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router";
import { toast } from "react-toastify";

export default function ProjectTeamView() {

  const navigate = useNavigate()
  const params = useParams()
  const projectId = params.projectId!

  const { data, isLoading, isError } = useQuery({
    queryKey: ["projectTeam", projectId],
    queryFn: () => getTeamMembers(projectId),
    retry: false
  })

  const queryClient = useQueryClient()
  const { mutate } = useMutation({
    mutationFn: deleteTeamMemberById,
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ["projectTeam", projectId] })
      toast.success(response)
    },
    onError: (response) => {
      toast.error(response.message)
    },
  })

  if (isLoading) return <p>Cargando...</p>
  if (isError) return <Navigate to="/404" />
  if (data) return (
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
      <h2 className="text-5xl font-black my-10">Miembros actuales</h2>
      {data.length ? (
        <ul role="list" className="divide-y divide-gray-100 border border-gray-100 mt-10 bg-white shadow-lg">
          {data.map((member) => (
            <li key={member._id} className="flex justify-between gap-x-6 px-5 py-10">
              <div className="flex min-w-0 gap-x-4">
                <div className="min-w-0 flex-auto space-y-2">
                  <p className="text-2xl font-black text-gray-600">{member.name}</p>
                  <p className="text-sm text-gray-400">{member.email}</p>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-x-6">
                <Menu as="div" className="relative flex-none">
                  <MenuButton className="-m-2.5 block p-2.5 text-gray-500 hover:text-gray-900">
                    <span className="sr-only">opciones</span>
                    <EllipsisVerticalIcon className="h-9 w-9" aria-hidden="true" />
                  </MenuButton>
                  <Transition
                    as={Fragment}
                    enter="transition ease-out duration-100"
                    enterFrom="transform opacity-0 scale-95"
                    enterTo="transform opacity-100 scale-100"
                    leave="transition ease-in duration-75"
                    leaveFrom="transform opacity-100 scale-100"
                    leaveTo="transform opacity-0 scale-95"
                  >
                    <MenuItems className="absolute right-0 z-10 mt-2 w-56 origin-top-right rounded-md bg-white py-2 shadow-lg ring-1 ring-gray-900/5 focus:outline-none">
                      <MenuItem>
                        <button
                          type='button'
                          className='block px-3 py-1 text-sm leading-6 text-red-500'
                          onClick={() => mutate({ projectId, memberId: member._id })}
                        >
                          Eliminar del Proyecto
                        </button>
                      </MenuItem>
                    </MenuItems>
                  </Transition>
                </Menu>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className='text-center py-20'>No hay miembros en este equipo</p>
      )}
      <AddMemberModal />
    </div>
  )
}
