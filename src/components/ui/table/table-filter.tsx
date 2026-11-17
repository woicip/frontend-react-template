import { cn } from "@/utils/cn";
import type { DetailedHTMLProps, HTMLAttributes } from "react";

export default function TableFilter(props: DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement>) {
  return (
    <div className={cn("w-full flex items-center justify-between", props.className)} {...props}>
      {props.children}
    </div>
  )
}