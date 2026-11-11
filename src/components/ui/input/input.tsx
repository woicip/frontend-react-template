import * as React from "react";
import { cn } from "@/utils/cn";
import { EyeIcon, FileTextIcon, TrashIcon } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import { useTheme } from "@/context/theme-context";
import { InputFileSingleDrop } from "./file-single-drop";
import { InputMultipleFileDrop } from "./file-multiple-drop";

const input = cva("", {
  variants: {
    variant: {
      primary: "input w-full",
      disabled: "input-disabled",
    },
    disabled: {
      false: null,
      true: ['cursor-not-allowed'],
    },
    size: {
      large: "text-regular py-[8px] px-[12px] rounded-[10px] gap-[6px]",
      medium: "text-regular py-[6px] px-[12px] rounded-[10px] gap-[6px]",
      small: "text-regular py-[5px] px-[10px] rounded-[10px] gap-[6px]",
    }
  },
  defaultVariants: {
    variant: "primary",
    size: "large",
    disabled: false
  }
})

type CustomInputProps = {
  label?: string
  icon?: React.ReactNode
  error?: string
}
type InputProps = VariantProps<typeof input>;
type InputComponentProps = React.DetailedHTMLProps<React.InputHTMLAttributes<HTMLInputElement>, HTMLInputElement> & InputProps & CustomInputProps

function InputRange(props: InputComponentProps & { onRangeChange?: (val: number) => void }){
  let ref = React.useRef<HTMLInputElement>(null);
  const {theme} = useTheme();
  const [value, setValue] = React.useState(0);

  const onRangeChange = (e: React.ChangeEvent<HTMLInputElement, HTMLInputElement>) => {
    const value = e.target.value;
    let current = ref.current as HTMLInputElement;
    const progress = (Number(value) / Number(ref.current?.max)) * 100;

    setValue(Number(value));
    current.style.background = `linear-gradient(to right, #2E57D1 ${progress}%, ${theme === "light" ? "#D9D9D9" : "#3D3D3D"} ${progress}%)`;
    props.onRangeChange?.(Number(value));
  }
  
  React.useEffect(() => {
    let current = ref.current as HTMLInputElement;
    const progress = (Number(value) / Number(ref.current?.max)) * 100;
    current.style.background = `linear-gradient(to right, #2E57D1 ${progress}%, ${theme === "light" ? "#D9D9D9" : "#3D3D3D"} ${progress}%)`;
  }, [theme])

  return (
    <input
      ref={ref}
      type={"range"}
      min={props.min || 0}
      max={props.max || 50}
      step={props.step || 1}
      value={value}
      className="custom-slider dark:bg-[#1E1E1E]"
      disabled={props.disabled || undefined}
      onChange={onRangeChange}
      {...props}
    />
  )
}

function Input({
  id = `input-${Math.random().toString(16).slice(2)}`,
  className,
  disabled,
  label,
  variant,
  type,
  icon,
  error,
  ...props
}: InputComponentProps){
  const [showPassword, setShowPassword] = React.useState(false);
  const isTypePassword = React.useMemo(() => type === "password", [type]);
  const typeValue = isTypePassword ? (showPassword ? "text" : "password") : type;
  const typeFile = type === "file";

  const clsnm = input({ 
    variant, 
    disabled, 
    className: cn(icon && "pl-9", isTypePassword && "pr-11", typeFile && "file:bg-primary file:text-white file:py-[7px] file:px-[10px] file:rounded-[10px] file:mr-[17px] file:cursor-pointer hover:file:opacity-95 cursor-pointer transition-all", "dark:text-white", className)
  })

  if(type === "color"){
    return (
      <input
        id={id}
        type={"color"}
        className="w-full"
        disabled={disabled || undefined}
        {...props}
      />
    )
  }

  if(type === "file"){
    const fileRef = React.useRef(null);
    const [files, setFiles] = React.useState<FileList | null>(null);
    
    const onChangeFile = (e: React.ChangeEvent<HTMLInputElement, HTMLInputElement>) => {
      const files = e.target.files;
      console.log(files);
      setFiles(files)
    }

    const onRemoveFile = () => {
      setFiles(null);
      fileRef.current
    }

    return (
      <div className="max-w-[350px] w-full relative group">
        { !files?.length && (
            <label htmlFor={id} className="w-full h-full absolute cursor-pointer">
              <input 
                id={id}
                ref={fileRef} 
                type="file" 
                accept={props.accept} 
                className="w-full h-full appearance-none sr-only" 
                onChange={onChangeFile} 
              />
            </label>
          )
        }

        <div className="w-full p-[10px] bg-natural-gradient dark:bg-dark-natural-gradient border border-black/10 dark:border-dark-border rounded-[10px] flex items-center justify-between group-hover:dark:bg-dark-natural-2-gradient transition-all">
          <div className="flex items-center justify-center gap-4">
            {
              files?.length ? (
                <div className="py-[8px] px-[8px] bg-primary-gradient rounded-[8px] text-white">
                  <FileTextIcon width={20} height={20} />
                </div>
              ) : (
                <div className="py-[6px] px-[8px] bg-primary-gradient rounded-[8px] text-white">
                  Browse File
                </div>
              )
            }

            <div>
              <span>{files?.length ? files[0].name : "No file chosen"}</span>
            </div>
          </div>

          { files?.length && (
              <div className="p-[6px] rounded-[5px] hover:bg-black/2 hover:dark:bg-white/10 cursor-pointer" onClick={onRemoveFile}>
                <TrashIcon width={20} height={20} className="text-red-500" />
              </div>
            )
          }
        </div>

        {props.accept ? (<p className="mt-[3px] text-xs text-[#808080] dark:text-dark-gray font-light">Format {props.accept} are allowed (max. 10 MB)</p>) : null}
      </div>
    )
  }

  if(type === "checkbox"){
    return (
      <label htmlFor={id} className="h-fit select-none w-fit relative flex items-center justify-center gap-[2px]">
        <input
          id={id}
          type={"checkbox"}
          className={cn("peer appearance-none w-[20px] h-[20px] border border-black/20 rounded-[6px] accent-blue-500 bg-white dark:bg-[#1E1E1E] checked:bg-primary-gradient focus:outline-none focus:ring-2 focus:ring-primary/60 focus:ring-offset-2 focus:dark:ring-offset-transparent disabled:border-gray-350 disabled:bg-gray-200 dark:border-dark-border", disabled ? "cursor-not-allowed disabled:dark:bg-dark-natural-gradient" : "cursor-pointer", className)}
          disabled={disabled || undefined}
          {...props}
        />
        <svg
          className="
            absolute left-[2px] top-0
            w-4 h-4 mt-1
            hidden peer-disabled:dark:text-text/40 peer-disabled:dark:text-white/60 peer-checked:block pointer-events-none"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          color="white"
          stroke="currentColor"
          stroke-width="4"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
        {label && <span className="ml-2 text-regular text-[#333333] dark:text-dark-gray">{label}</span>}
      </label>
    )
  }

  if(type === "radio"){
    return (
      <label htmlFor={id} className="select-none w-fit relative flex items-center justify-center gap-[2px]">
        <input
          id={id}
          type={"radio"}
          className="peer appearance-none w-5 h-5 bg-white border border-black/20 rounded-full disabled:border-gray-350 disabled:bg-gray-200"
          disabled={disabled || undefined}
          {...props}
        />
        <div className="absolute left-[4px] w-3 h-3 peer-checked:bg-primary rounded-full" />
        {label && <span className="ml-2 text-regular text-[#333333] dark:text-dark-gray">{label}</span>}
      </label>
    )
  }

  if(type === "search"){
    return (
      <label htmlFor={id} className="relative flex flex-col gap-[4px]">
        {label && <span className="mx-2.5 block text-small text-[#333333] dark:text-dark-gray">{label}</span>}
        <div className="relative">
          {icon && <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#999999]">{icon}</span>}

          <input
            id={id}
            type={typeValue}
            className={clsnm}
            disabled={disabled || undefined}
            {...props}
          />

          {isTypePassword && 
            (
              <span 
                className={cn('select-none w-[33px] h-[33px] flex items-center justify-center absolute right-2 top-1/2 -translate-y-1/2 text-[#999999] rounded-[10px] transition-all', !disabled ? 'cursor-pointer hover:bg-black/5' : 'cursor-not-allowed')}
                onClick={() => setShowPassword((prev) => !prev)}
              >
                <EyeIcon className="w-[18px] h-[18px]" />
              </span>
            )
          }
        </div>
      </label>
    )
  }

  return (
    <label htmlFor={id} className="relative flex flex-col gap-[4px]">
      {label && <span className="mx-2.5 block text-small text-[#333333] dark:text-dark-gray">{label}</span>}
      <div className="relative">
        {icon && <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#999999]">{icon}</span>}

        <input
          id={id}
          type={typeValue}
          className={cn(clsnm)}
          disabled={disabled || undefined}
          {...props}
        />

        {isTypePassword && 
          (
            <span 
              className={cn('select-none w-[33px] h-[33px] flex items-center justify-center absolute right-2 top-1/2 -translate-y-1/2 text-[#999999] rounded-[10px] transition-all', !disabled ? 'cursor-pointer hover:bg-black/5' : 'cursor-not-allowed')}
              onClick={() => setShowPassword((prev) => !prev)}
            >
              <EyeIcon className="w-[18px] h-[18px]" />
            </span>
          )
        }
      </div>
      {error ? <p className="text-xs text-red-500 mt-1">{error}</p> : null}
    </label>
  )
}

Input.Range = InputRange;
Input.SingleFileDrop = InputFileSingleDrop;
Input.MultipleFileDrop = InputMultipleFileDrop;

export { Input }