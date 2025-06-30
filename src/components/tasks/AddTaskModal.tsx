import { createTask } from '@/api/TaskAPI';
import type { TaskFormData } from '@/types/tasks';
import { Dialog, DialogPanel, DialogTitle, Transition, TransitionChild } from '@headlessui/react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Fragment } from 'react';
import { useForm } from 'react-hook-form';
import { useLocation, useNavigate, useParams } from 'react-router';
import { toast } from 'react-toastify';
import TaskForm from './TaskForm';

const initialValues: TaskFormData = {
  taskName: "",
  description: "",
}

export default function AddTaskModal() {
  const { pathname, search } = useLocation() // tiene el query param
  const queryParams = new URLSearchParams(search)
  const taskModal = queryParams.get("newTask")
  const show = taskModal ? true : false

  const params = useParams()
  const projectId = params.projectId!
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const {
    register,
    handleSubmit,
    formState: { errors},
    reset } = useForm({ defaultValues: initialValues})

  const { mutate } = useMutation({
    mutationFn: createTask,
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ["projectId", projectId] })
      toast.success(response)
      reset()
      navigate(pathname)
    },
    onError: (response) => {
      toast.error(response.message)
    },
  })
  const handleSubmitForm = (formData: TaskFormData) => {
    const data = {
      formData,
      projectId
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
                    Nueva Tarea
                  </DialogTitle>

                  <p className="text-xl font-bold">Llena el formulario y crea  {''}
                    <span className="text-fuchsia-600">una tarea</span>
                  </p>

                  <form
                    className='mt-2'
                    onSubmit={handleSubmit(handleSubmitForm)}
                    noValidate
                  >
                    <TaskForm register={register} errors={errors} />
                    <input
                      type="submit"
                      value="Crear Tarea"
                      className="bg-fuchsia-400 hover:bg-fuchsia-500 transition-all py-1 px-4 text-lg font-semibold text-white w-full" />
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