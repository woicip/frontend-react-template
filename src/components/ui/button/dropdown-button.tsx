import { cn } from "@/utils/cn";
import { useEffect, useState } from "react";
import { useMergedRef } from "@/utils/merge-ref";
import { Button } from "@/components/ui/button/button";
import { useContextDropdown } from "@/hooks/use-context-dropdown";
import { autoUpdate, flip, offset, shift, useClick, useDismiss, useFloating, useInteractions } from "@floating-ui/react";

export type DropdownOptionValue = {
  label: string;
  value: string;
}

export type DropdownButtonProps = {
  value?: string | null;
  children?: React.ReactNode;
  placeholder?: string;
  className?: string;
  btnClassName?: string;
  dropdownClassName?: string;
  error?: string;
  render?: (props: { isActive: boolean }) => React.ReactNode;
  options: DropdownOptionValue[];
  onChange: (value: DropdownOptionValue) => void;
}

export function DropdownButton(props: DropdownButtonProps){
  const { open, setOpen, ref, subRef: dropdownRef, closeDropdown } = useContextDropdown();

  const [ value, setValue ] = useState<DropdownOptionValue | null>();
  
  const { refs, floatingStyles, context } = useFloating({
    open,
    onOpenChange: setOpen,
    whileElementsMounted: autoUpdate,
    middleware: [offset(8), shift(), flip()]
  })

  const click = useClick(context);
  const dismiss = useDismiss(context);
  
  const { getFloatingProps } = useInteractions([click, dismiss]);
  const mergerParentRefs = useMergedRef<HTMLDivElement>(ref, refs.setReference);
  const mergedRefs = useMergedRef<HTMLDivElement>(dropdownRef, refs.setFloating)

  useEffect(() => {
    setValue(props.options?.find((opt) => opt.value === props.value) || null);
  }, [props.value, props.options])

  const handleOptionClick = (option: DropdownOptionValue) => {
    setValue(option);
    props.onChange(option);
    closeDropdown();
  }

  return (
    <div 
      ref={mergerParentRefs}
      className={cn("flex flex-col gap-2 relative ", props.className)}
    >
      <div 
      >
        {
          props.render ? (
            <>
              {props.render({ isActive: open })}
            </>
          ) : (
            <Button
              dropdown
              type="button"
              variant={"secondary"}
              mode={open ? 'open' : 'closed'}
              className={cn("w-full focus:shadow-hover whitespace-nowrap", props.btnClassName, props.error && "")}
              // onClick={onClickBtn}
            >
              {props.children ? props.children : value ? value.label : props.placeholder || "Select"}
            </Button>
          )
        }
      </div>

      { open ? (
          <div 
            {...getFloatingProps()}
            ref={mergedRefs}
            style={floatingStyles}
            className={cn("w-full max-h-[250px] flex flex-col rounded-[8px] border border-black/10 dark:border-dark-border  bg-natural-gradient dark:bg-dark-natural-gradient shadow-primary overflow-auto dark:shadow-2xl z-20", props.dropdownClassName)}
          >
            {
              props.options.map((option, i) => (
                <button
                  key={option.value}
                  type="button" 
                  className={cn("border-black/10 dark:border-dark-border py-[8px] px-[10px] text-regular text-text text-left hover:bg-black/5 cursor-pointer dark:text-dark-gray hover:dark:bg-white/10 whitespace-nowrap", props.options.length-1 !== i && "border-b")}
                  onClick={handleOptionClick.bind(null, option)}
                >
                  {option.label}
                </button>
              ))
            }
          </div>
        ) : (null)
      }
    </div>
  )
}