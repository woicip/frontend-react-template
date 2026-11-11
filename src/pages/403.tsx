import { Button } from "@/components/ui/button/button";
import { AlertTriangleIcon } from "lucide-react";

export default function Forbidden(){
  return (
    <div className="w-full h-[85vh] flex items-center justify-center">
      <div className="flex flex-col items-center justify-center gap-[26px]">
        <div className="flex flex-col items-center justify-center gap-[10px]">
          <div className="p-[16px] bg-red-500/20 text-red-500 w-fit rounded-[14px]">
            <AlertTriangleIcon />
          </div>
          <div>
            <h1 className="text-2xl font-semibold text-center text-black dark:text-white">Access Denied.</h1>
            <p className="text-black/80 dark:text-white/80">You don’t have permission to view this page.</p>
          </div>
        </div>

        <Button variant="secondary" size="small">Go to Dashboard</Button>
      </div>
    </div>
  )
}