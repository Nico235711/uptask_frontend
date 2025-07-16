import { getTaskById, updateTaskStatus } from '@/api/TaskAPI';
import { statusTranslations } from '@/locales/es';
import type { Project } from '@/types/projects';
import type { TaskStatus } from '@/types/tasks';
import { formatDate } from '@/utils/formatDate';
import { Dialog, DialogPanel, DialogTitle, Transition, TransitionChild } from '@headlessui/react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Fragment, type ChangeEvent } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router';
import { toast } from 'react-toastify';
import NotesPanel from '../notes/NotesPanel';

type TaskModalDetailsProps = {
  projectId: Project["_id"]
}

export default function TaskModalDetails({ projectId }: TaskModalDetailsProps) {

  const navigate = useNavigate()
  const { pathname, search } = useLocation()
  const queryParams = new URLSearchParams(search)
  const taskId = queryParams.get("taskId")!
  const show = taskId ? true : false

  const { data, isLoading, isError } = useQuery({
    queryKey: ["taskId", taskId],
    queryFn: () => getTaskById({ projectId, taskId }),
    enabled: !!taskId
  })

  const queryClient = useQueryClient()
  const { mutate } = useMutation({
    mutationFn: updateTaskStatus,
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ["projectId", projectId] })
      queryClient.invalidateQueries({ queryKey: ["taskId", taskId] })
      toast.success(response)
      navigate(pathname)
    },
    onError: (response) => {
      toast.error(response.message)
    },
  })
  const handleChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const status = e.target.value as TaskStatus
    const data = {
      projectId,
      taskId,
      status
    }
    mutate(data)
  }

  if (isLoading) return <p>Cargando...</p>
  if (isError) return <Navigate to="/404" />
  if (data) return (
    <>
      <Transition appear show={show} as={Fragment}>
        <Dialog as="div" className="relative z-10" onClose={() => navigate(pathname, { replace: true })}>
          <TransitionChild
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black/60" />
          </TransitionChild>

          <div className="fixed inset-0 overflow-y-auto">
            <div className="flex min-h-full items-center justify-center p-4 text-center">
              <TransitionChild
                as={Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0 scale-95"
                enterTo="opacity-100 scale-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100 scale-100"
                leaveTo="opacity-0 scale-95"
              >
                <DialogPanel className="w-full max-w-4xl transform overflow-hidden rounded-2xl bg-white text-left align-middle shadow-xl transition-all p-16">
                  <p className='text-sm text-slate-400'>Agregada el: {formatDate(data.createdAt)}</p>
                  <p className='text-sm text-slate-400'>Última actualización: {formatDate(data.updatedAt)}</p>
                  <DialogTitle
                    as="h3"
                    className="font-black text-4xl text-slate-600 my-5"
                  >{data.taskName}
                  </DialogTitle>
                  <p className='text-lg text-slate-500 mb-2'>Descripción: {data.description}</p>
                  {data.completedBy.length ? (
                    <>
                      <p className='text-lg text-slate-500 mb-2'>Historial de cambios:</p>
                      <div className="h-28 overflow-y-scroll border-2 border-gray-300 rounded">
                        <ul className='list-decimal pl-10'>
                          {data.completedBy.map(log => (
                            <li
                              className='text-lg text-slate-500 mb-2'
                              key={log._id}
                            >Estado: {statusTranslations[log.status]}. Modificada por: {log.user.name}</li>
                          ))}
                        </ul>
                      </div>
                    </>
                  ) : null}
                  <div className='my-5 space-y-3'>
                    <label className='font-bold'>Estado Actual:</label>
                    <select
                      className='w-full p-3 border-2 border-gray-300'
                      defaultValue={data.status}
                      onChange={handleChange}
                    >
                      {Object.entries(statusTranslations).map(([status, translation]) => (
                        <option
                          value={status}
                          key={status}
                          className='capitalize'
                        >{translation}</option>
                      ))}
                    </select>
                  </div>
                  <NotesPanel notes={data.notes} />
                </DialogPanel>
              </TransitionChild>
            </div>
          </div>
        </Dialog >
      </Transition >
    </>
  )
}