import { cva, type VariantProps } from "class-variance-authority";
import type { ReactNode } from "react";

const alert = cva("select-none p-[15px] flex items-center gap-[10px] rounded-[12px] border border-black/20 shadow-primary hover:shadow-hover animate-popup origin-top-right", {
  variants: {
    variant: {
      primary: "text-text dark:text-dark-gray bg-natural-gradient dark:bg-dark-natural-gradient dark:border-dark-border",
      danger: "text-danger bg-alert-danger-gradient dark:bg-alert-danger-dark-gradient dark:border-white/10",
      success: "text-success bg-alert-success-gradient dark:bg-alert-success-dark-gradient dark:border-white/10"
    }
  },
  defaultVariants: {
    variant: "primary"
  }
})

type AlertOption = {
  icon?: ReactNode
}
type AlertCVA = VariantProps<typeof alert>;
type AlertProps = React.DetailedHTMLProps<React.HTMLAttributes<HTMLDivElement>, HTMLDivElement> & AlertCVA & AlertOption;

export function Alert({
  icon,
  className,
  variant,
  ...props
}: AlertProps){
  const clsnm = alert({ variant, className })

  return (
    <div className={clsnm} {...props}>
      { icon ? icon : null }
      <p>{props.children}</p>
    </div>
  )
}