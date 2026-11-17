import { cn } from "@/utils/cn";
import { cva, type VariantProps } from "class-variance-authority"
import { ChevronDownIcon, ChevronUpIcon, LoaderCircle } from "lucide-react";

const button = cva("w-fit flex items-center active:scale-[.98] transition-all", {
  variants: {
    variant: {
      primary: "bg-primary-gradient border border-black/10 shadow-primary hover:shadow-hover hover:opacity-95 text-white",
      secondary: "bg-natural-gradient dark:bg-dark-natural-gradient dark:text-dark-gray dark:border-dark-border border border-black/10 shadow-primary hover:shadow-hover hover:opacity-95 text-text hover:dark:bg-dark-natural-2-gradient",
      disabled: "bg-[#d4d4d4] dark:bg-[#404040] border border-[#8f8f8f] shadow-primary text-[#838383]",
      danger: "danger-gradient border border-black/10 shadow-primary hover:shadow-hover hover:opacity-95 text-white transition-all",
    },
    size: {
      large: "text-regular py-[8px] px-[12px] rounded-[10px] gap-[6px]",
      medium: "text-regular py-[6px] px-[12px] rounded-[10px] gap-[6px]",
      small: "text-regular py-[5px] px-[10px] rounded-[10px] gap-[6px]",
    },
    disabled: {
      false: ["cursor-pointer"],
      true: ['cursor-not-allowed', 'border border-white/5', 'active:scale-[1]', 'hover:shadow-primary']
    },
  },
  defaultVariants: {
    variant: "primary",
    size: "large",
    disabled: false,
  }
})

type CustomInputProps = {
  icon?: React.ReactNode
  dropdown?: boolean;
  mode?: 'open' | 'closed',
  loading?: boolean;
  innerClassname?: string;
}

/**
 * Establishing a visual button hierarchy.
 * Use 'secondary' for actions within tables or cards to avoid visual clutter.
 * @default variant: "primary"
 * disabled: false
 * size: large
 */
type InputProps = VariantProps<typeof button>;
type ButtonComponentProps = React.DetailedHTMLProps<React.ButtonHTMLAttributes<HTMLButtonElement>, HTMLButtonElement> & InputProps & CustomInputProps

/**
 * A basic button component that supports a loading state and keyboard accessibility.
 *
 * @example
 * <Button variant="primary" loading={isDeleting} onClick={handleSave}>
 *   Save
 * </Button>
 * 
 * <Button variant="secondary" onClick={handleBack}>
 *   Back
 * </Button>
 * 
 * <Button variant="danger" loading={isDeleting} onClick={handleDelete}>
 *   Delete
 * </Button>
 * 
 * <Button dropdown variant="secondary" onClick={handleDelete}>
 *   Dropdown
 * </Button>
 */
function Button({
  className,
  disabled,
  variant,
  size,
  icon,
  dropdown,
  mode,
  ref,
  loading,
  ...props
}: ButtonComponentProps){
  const clsnm = button({
    variant,
    disabled,
    size,
    className: cn(dropdown ? "justify-between" : "justify-center", className, loading && "cursor-not-allowed")
  })

  return (
    <button
      ref={ref}
      className={clsnm}
      disabled={loading || disabled || undefined}
      {...props}
    > 
      {
        loading ? (
          <div>
            <LoaderCircle width={26} height={26} className="animate-spin" />
          </div>
        ) : (
          <div className={cn("flex items-center gap-[6px]", props.innerClassname)}>
            {icon && <span className="">{icon}</span>}
            {props.children}
          </div>
        )
      }

      {dropdown ? mode === 'open' ? (<ChevronUpIcon className="w-[18px] h-[18px]" />) :
        (<ChevronDownIcon className="w-[18px] h-[18px]" />) : (null)
      }
    </button>
  )
}

export { Button }