import type { PropsWithChildren } from "react";

export default function InputLabel(props: PropsWithChildren){
  return (
    <span className="text-sm font-medium text-left dark:text-white/50 text-black/50">
      {props.children}
    </span>
  )
}