import type { ReactNode } from "react";

export default function AuthContainer({ children }: { children?: ReactNode }){
  return (
    <div className="w-screen h-screen bg-background dark:bg-background-dark">
      {children}
    </div>
  )
}