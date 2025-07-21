import { deleteTaskById } from '@/api/TaskAPI';
import type { Project } from '@/types/projects';
import type { TaskProject } from '@/types/tasks';
import type { User } from '@/types/user';
import { isManager } from '@/utils/policies';
import { useDraggable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import { Menu, MenuButton, MenuItem, MenuItems, Transition } from "@headlessui/react";
import { EllipsisVerticalIcon } from "@heroicons/react/20/solid";
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Fragment } from 'react';
import { useNavigate, useParams } from 'react-router';
import { toast } from 'react-toastify';

type TaskCardProps = {
  task: TaskProject
  managerId: Project["manager"]
  userId: User["_id"]
}

export default function TaskCard({ task, userId, managerId }: TaskCardProps) {

  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: task._id,
  });
  const style = {
    transform: CSS.Translate.toString(transform)
  }

  const navigate = useNavigate()
  const params = useParams()
  const projectId = params.projectId!
  const queryClient = useQueryClient()
  const { mutate } = useMutation({
    mutationFn: deleteTaskById,
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ["projectId", projectId] })
      toast.success(response)
    },
    onError: (response) => {
      toast.error(response.message)
    },
  })

  return (
    <li
      className='p-5 bg-white flex justify-between'
      {...attributes}
      {...listeners}
      ref={setNodeRef}
      style={style}
    >
      <div className='space-y-3'>
        <button
          type="button"
          onClick={() => navigate(`?taskId=${task._id}`)}
        >{task.taskName}</button>
        <p>{task.description}</p>
      </div>
      <div className="flex shrink-0 gap-x-6">
        <Menu as="div" className="relative flex-none">
          <MenuButton className="-m-2.5 block p-2.5 text-gray-500 hover:text-gray-900">
            <span className="sr-only">opciones</span>
            <EllipsisVerticalIcon className="h-9 w-9" aria-hidden="true" />
          </MenuButton>
          <Transition as={Fragment} enter="transition ease-out duration-100" enterFrom="transform opacity-0 scale-95"
            enterTo="transform opacity-100 scale-100" leave="transition ease-in duration-75"
            leaveFrom="transform opacity-100 scale-100" leaveTo="transform opacity-0 scale-95">
            <MenuItems
              className="absolute right-0 z-10 mt-2 w-56 origin-top-right rounded-md bg-white py-2 shadow-lg ring-1 ring-gray-900/5 focus:outline-none">
              <MenuItem>
                <button
                  type='button'
                  className='block px-3 py-1 text-sm leading-6 text-gray-900'
                  onClick={() => navigate(`?taskId=${task._id}`)}
                >
                  Ver Tarea
                </button>
              </MenuItem>
              {isManager(managerId, userId) && (
                <>
                  <MenuItem>
                    <button
                      type='button'
                      className='block px-3 py-1 text-sm leading-6 text-gray-900'
                      onClick={() => navigate(`?editTask=${task._id}`)}
                    >
                      Editar Tarea
                    </button>
                  </MenuItem>

                  <MenuItem>
                    <button
                      type='button'
                      className='block px-3 py-1 text-sm leading-6 text-red-500'
                      onClick={() => mutate({ projectId, taskId: task._id })}
                    >
                      Eliminar Tarea
                    </button>
                  </MenuItem>
                </>
              )}
            </MenuItems>
          </Transition>
        </Menu>
      </div>
    </li>
  )
}
