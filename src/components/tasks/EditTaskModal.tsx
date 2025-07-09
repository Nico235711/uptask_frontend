import { updateTaskById } from '@/api/TaskAPI';
import type { Project } from '@/types/projects';
import type { Task, TaskFormData } from '@/types/tasks';
import { Dialog, DialogPanel, DialogTitle, Transition, TransitionChild } from '@headlessui/react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Fragment } from 'react';
import { useForm } from 'react-hook-form';
import { useLocation, useNavigate } from 'react-router';
import { toast } from 'react-toastify';
import TaskForm from './TaskForm';

type EditTaskModalProps = {
  data: TaskFormData
  taskId: Task["_id"]
  projectId: Project["_id"]
}

export default function EditTaskModal({ data, taskId, projectId }: EditTaskModalProps) {

  const { pathname } = useLocation() // tiene el query param
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const {
    register,
    handleSubmit,
    formState: { errors},
    reset } = useForm({ defaultValues: data})

  const { mutate } = useMutation({
    mutationFn: updateTaskById,
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ["projectId", projectId] })
      queryClient.invalidateQueries({ queryKey: ["taskId", taskId] })
      toast.success(response)
      reset()
      navigate(pathname)
    },
    onError: (response) => {
      toast.error(response.message)
    },
  })
  const show = taskId ? true : false
  const handleSubmitForm = (formData: TaskFormData) => {
    const data = {
      formData,
      projectId,
      taskId,
    }
    mutate(data)
  }

  return (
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
                  <DialogTitle
                    as="h3"
                    className="font-black text-4xl  my-5"
                  >
                    Editar Tarea
                  </DialogTitle>

                  <p className="text-xl font-bold">Llena el formulario y edita  {''}
                    <span className="text-fuchsia-500">una tarea</span>
                  </p>

                  <form
                    className='mt-2'
                    onSubmit={handleSubmit(handleSubmitForm)}
                    noValidate
                  >
                    <TaskForm register={register} errors={errors} />
                    <input
                      type="submit"
                      value="Guardar Cambios"
                      className="bg-fuchsia-500 hover:bg-fuchsia-600 transition-all py-1 px-4 text-lg font-semibold text-white w-full" />
                  </form>

                </DialogPanel>
              </TransitionChild>
            </div>
          </div>
        </Dialog>
      </Transition>
    </>
  )
}