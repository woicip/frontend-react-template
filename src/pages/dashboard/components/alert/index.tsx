import { Alert } from "@/components/ui/alert/alert";
import { Button } from "@/components/ui/button/button";
import { AlertTriangleIcon, CheckIcon, InfoIcon } from "lucide-react";
import toast, { Toaster, type ToastOptions } from 'react-hot-toast';

export default function Index() {
  const toastOption = { position: 'top-right', duration: 1000 } as ToastOptions
  const infoHandler = () => toast.custom(() => <Alert>Please check for form fields.</Alert>, toastOption)
  const alertHandler = () => toast.custom(<Alert variant={"danger"}>You have reached maximum quota!</Alert>, toastOption)
  const successHandler = () => toast.custom(<Alert variant={"success"}>Successfully Saved Changes!</Alert>, toastOption)

  return (
    <div className="w-full h-full flex flex-col gap-4 items-center justify-center">
      <Toaster />

      <div className="flex items-center gap-2.5">
        <div className="flex flex-col gap-2">
          <Alert icon={<InfoIcon size={20} />}>Please check for form fields.</Alert>
          <Button variant="secondary" onClick={infoHandler}>Trigger Info</Button>
        </div>

        <div className="flex flex-col gap-2">
          <Alert icon={<AlertTriangleIcon size={20} />} variant={"danger"}>You have reached maximum quota!</Alert>
          <Button variant="secondary" onClick={alertHandler}>Trigger Alert</Button>
        </div>

        <div className="flex flex-col gap-2">
          <Alert icon={<CheckIcon size={20} />} variant={"success"}>Successfully Saved Changes!</Alert>
          <Button variant="secondary" onClick={successHandler}>Trigger Success</Button>
        </div>
      </div>
    </div>
  )
}