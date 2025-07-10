import { deleteProjectById, getAllProjects } from "@/api/ProjectAPI";
import { useAuth } from "@/hooks/useAuth";
import { isManager } from "@/utils/policies";
import { Menu, MenuButton, MenuItem, MenuItems, Transition } from '@headlessui/react';
import { EllipsisVerticalIcon } from '@heroicons/react/20/solid';
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Fragment } from 'react';
import { Link, Navigate, useNavigate } from "react-router";
import { toast } from "react-toastify";

export default function DashboardView() {

  const { data: user, isLoading: authLoading } = useAuth()
  const { data, isLoading, isError } = useQuery({
    queryKey: ["projects"],
    queryFn: getAllProjects,
  })
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const { mutate } = useMutation({
    mutationFn: deleteProjectById,
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ["projects"] })
      toast.success(response)
      navigate("/")
    },
    onError: (response) => {
      toast.error(response.message)
    },
  })

  if (isLoading && authLoading) return <p>Cargando...</p>
  if (isError) return <Navigate to="/404" />
  if (data && user) return (
    <>
      {
        data.length > 0 ? (
          <>
            <h1 className="text-4xl font-bold text-gray-800">Mis Proyectos</h1>
            <p className="text-lg text-gray-600">Aquí podrás ver tus proyectos administrarlos</p>
            <nav className="mt-2">
              <Link
                to="/projects/create"
                className="bg-fuchsia-500 hover:bg-fuchsia-600 transition-all py-1 px-4 text-lg font-semibold text-white"
              >Crear Proyecto</Link>
            </nav>
            <ul role="list" className="divide-y divide-gray-100 border border-gray-100 mt-10 bg-white shadow-lg">
              {data.map((project) => (
                <li key={project._id} className="flex justify-between gap-x-6 px-5 py-10">
                  <div className="flex min-w-0 gap-x-4">
                    <div className="min-w-0 flex-auto space-y-2 relative">
                      {isManager(project.manager, user._id) ? (
                        <p className="absolute -top-8 -left-8 px-3 py-1 rounded-full text-sm font-medium bg-amber-500 text-white">Manager</p>
                      ) : (
                        <p className="absolute -top-8 -left-8 px-3 py-1 rounded-full text-sm font-medium bg-sky-500 text-white">Colaborador</p>
                      )}
                      <Link to={`/projects/${project._id}`}
                        className="text-gray-600 cursor-pointer hover:underline text-3xl font-bold"
                      >{project.projectName}</Link>
                      <p className="text-sm text-gray-400">
                        Cliente: {project.clientName}
                      </p>
                      <p className="text-sm text-gray-400">
                        {project.description}
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-x-6">
                    <Menu as="div" className="relative flex-none">
                      <MenuButton className="-m-2.5 block p-2.5 text-gray-500 hover:text-gray-900">
                        <span className="sr-only">opciones</span>
                        <EllipsisVerticalIcon className="h-9 w-9" aria-hidden="true" />
                      </MenuButton>
                      <Transition as={Fragment} enter="transition ease-out duration-100"
                        enterFrom="transform opacity-0 scale-95" enterTo="transform opacity-100 scale-100"
                        leave="transition ease-in duration-75" leaveFrom="transform opacity-100 scale-100"
                        leaveTo="transform opacity-0 scale-95">
                        <MenuItems
                          className="absolute right-0 z-10 mt-2 w-56 origin-top-right rounded-md bg-white py-2 shadow-lg ring-1 ring-gray-900/5 focus:outline-none"
                        >
                          <MenuItem>
                            <Link to={`/projects/${project._id}`}
                              className='block px-3 py-1 text-sm leading-6 text-gray-900'>
                              Ver Proyecto
                            </Link>
                          </MenuItem>
                          {isManager(project.manager, user._id) && (
                            <>
                              <MenuItem>
                                <Link to={`/projects/${project._id}/edit`}
                                  className='block px-3 py-1 text-sm leading-6 text-gray-900'>
                                  Editar Proyecto
                                </Link>
                              </MenuItem>
                              <MenuItem>
                                <button
                                  type='button'
                                  className='block px-3 py-1 text-sm leading-6 text-red-500'
                                  onClick={() => mutate(project._id)}
                                >
                                  Eliminar Proyecto
                                </button>
                              </MenuItem>
                            </>
                          )}
                        </MenuItems>
                      </Transition>
                    </Menu>
                  </div>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p className="text-lg text-center">
            No hay proyectos. Crea uno {""}
            <Link
              to="/projects/create"
              className="text-fuchsia-500 hover:underline"
            >aquí</Link>
          </p>
        )
      }
    </>
  )
}
