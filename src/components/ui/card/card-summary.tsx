import useHide from "@/hooks/use-hide";
import { cn } from "@/utils/cn";
import { EyeIcon, EyeOffIcon } from "lucide-react";
import type { ReactNode } from "react";

export interface CardSummaryProps {
  icon: ReactNode;
  iconTheme: "success" | "danger" | "alert" | "info" | "purple"
  title: string;
  children: ReactNode;
  className?: string;
}

export function IconTheme(props: { theme: CardSummaryProps['iconTheme'], children: ReactNode }) {
  if(props.theme === "info"){
    return (
      <div className={cn("w-[28px] h-[28px] rounded-[8px] flex items-center justify-center", "bg-[#2D5BFF]/10")}>
        <span className="font-medium text-[#2D5BFF]">{props.children}</span>
      </div>
    )
  }

  if(props.theme === "alert"){
    return (
      <div className={cn("w-[28px] h-[28px] rounded-[8px] flex items-center justify-center", "bg-[#F59E0B]/10")}>
        <span className="font-medium text-[#F59E0B]">{props.children}</span>
      </div>
    )
  }

  if(props.theme === "danger"){
    return (
      <div className={cn("w-[28px] h-[28px] rounded-[8px] flex items-center justify-center", "bg-[#EF4444]/10")}>
        <span className="font-medium text-[#EF4444]">{props.children}</span>
      </div>
    )
  }

  if(props.theme === "success"){
    return (
      <div className={cn("w-[28px] h-[28px] rounded-[8px] flex items-center justify-center", "bg-[#10B981]/10")}>
        <span className="font-medium text-[#10B981]">{props.children}</span>
      </div>
    )
  }

  if(props.theme === "purple"){
    return (
      <div className={cn("w-[28px] h-[28px] rounded-[8px] flex items-center justify-center", "bg-[#C084FC]/10")}>
        <span className="font-medium text-[#C084FC]">{props.children}</span>
      </div>
    )
  }

  return (
    <div className={cn("bg-black/10 dark:bg-white/10")}>
      <span className="font-medium text-black/60 dark:text-gray-300">{props.children}</span>
    </div>
  )
}

export function CardSummary(props: CardSummaryProps){
  return (
    <div className={cn("p-[20px] py-[15px] pb-[10px] flex flex-col gap-[10px] border border-black/10 shadow-primary rounded-3xl dark:border-white/10 dark:text-white bg-natural-gradient dark:bg-dark-natural-gradient dark:border-white/10", props.className)}>
      <div className="flex items-center gap-[5px]">
        <IconTheme theme={props.iconTheme} children={props.icon} />
        <p className=" text-small">{props.title}</p>
      </div>
      <div>
        {props.children}
      </div>
      {/* <h4 className="text-h4 font-semibold">{props.children}</h4> */}
    </div>
  )
}

export function CardSummaryReveal(props: CardSummaryProps){
  const { hide, toggleHide } = useHide({ hide: true });

  return (
    <div className={cn("p-[20px] py-[15px] pb-[10px] flex flex-col gap-[10px] border border-black/10 shadow-primary rounded-3xl dark:border-white/10 dark:text-white bg-natural-gradient dark:bg-dark-natural-gradient dark:border-white/10", props.className)}>
      <div className="flex items-center gap-[5px]">
        <IconTheme theme={props.iconTheme} children={props.icon} />
        <p className=" text-small">{props.title}</p>
      </div>

      <div className="flex items-center justify-between">
        <h4 className="text-h4 font-semibold">
          {hide ? "Rp ---" : props.children}
        </h4>

        <button 
          onClick={toggleHide} 
          className="p-[10px] flex items-center text-sm rounded-[8px] bg-black/10 dark:bg-white/10 cursor-pointer dark:hover:bg-white/20 hover:bg-black/20 transition-all"
        >
          {hide ? <EyeIcon size={18} /> : <EyeOffIcon size={18} />}
        </button>
      </div>
    </div>
  )
}