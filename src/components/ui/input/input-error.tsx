import { cn } from "@/utils/cn";

export interface InputErrorProps {
  error?: string | boolean;
}

export default function InputError(props: InputErrorProps){
  return (
    <span 
      className={cn("text-sm font-medium text-left dark:text-white/50 text-black/50 absolute top-0 right-0", props.error && "text-red-500")}
    >
      {props.error}
    </span>
  )
}