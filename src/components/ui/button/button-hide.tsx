import useHide from "@/hooks/use-hide";
import { Button } from "./button";
import { EyeIcon, EyeOffIcon } from "lucide-react";

export default function ButtonHide(props: { hide?: boolean, toggleHide?: () => void }){
  const { hide, toggleHide } = useHide();

  const onClick = () => {
    if(props.toggleHide){
      props.toggleHide();
    } else {
      toggleHide();
    }
  }
  
  return (
    <div className="flex items-center gap-2">
      {
        props.hide || hide ? (
          <Button size={"small"} variant="secondary" icon={<EyeIcon size={18} />} onClick={onClick}>Show</Button>

        ) : (
          <Button size={"small"} variant="secondary" icon={<EyeOffIcon size={18} />} onClick={onClick}>Hide</Button>
        )
      }
    </div>
  )
}