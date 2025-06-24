import type { PropsWithChildren } from "react";

export default function ErrorMessage({ children }: PropsWithChildren) {

  return (
    <p className="bg-red-50 text-red-500 text-lg py-2 text-center">{children}</p>
  )
}
