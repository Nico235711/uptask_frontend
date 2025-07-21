import { useDroppable } from "@dnd-kit/core";

type DropTaskProps = {
  status: string
}

export default function DropTask({ status }: DropTaskProps) {

  const { setNodeRef, isOver } = useDroppable({
    id: status,
  });
  const style = {
    opacity: isOver ? .5 : 1
  }

  return (
    <div
      className="text-sm font-bold uppercase p-2 border border-dashed border-gray-300 mt-3 rounded text-center"
      ref={setNodeRef}
      style={style}
    >Soltar tarea aquí</div>
  )
}
