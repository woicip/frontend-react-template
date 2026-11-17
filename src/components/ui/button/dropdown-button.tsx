import { Button } from "@/components/ui/button/button";
import { useContextDropdown } from "@/hooks/use-context-dropdown";
import { cn } from "@/utils/cn";
import { useMergedRef } from "@/utils/merge-ref";
import { autoUpdate, flip, offset, shift, useClick, useDismiss, useFloating, useInteractions } from "@floating-ui/react";
import { useState } from "react";

/**
 * Represents a selectable option in a dropdown button.
 *
 * @example
 * const option: DropdownOptionValue = {
 *   label: 'This Week',
 *   value: 'this_week',
 * };
 */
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
  options: DropdownOptionValue[];
  onChange: (value: DropdownOptionValue) => void;
  render?: (props: { isActive: boolean }) => React.ReactNode;
}

/**
 * DropdownButton is selectable option in a dropdown or select component.
 *
 * @example
 * <DropdownButton
    className="w-[250px]"
    value={value?.value}
    options={[
      { label: "This Week", value: "this_week" },
      { label: "This Month", value: "this_month" },
      { label: "This Year", value: "this_year" },
    ]}
    onChange={(option) => setValue(option)}
  >
    {value?.label}
  </DropdownButton>
 */
export function DropdownButton({
  placeholder = "Select",
  ...props
}: DropdownButtonProps) {
  const { 
    open, 
    setOpen, 
    ref, 
    subRef: dropdownRef, 
    openDropdown, 
    closeDropdown 
  } = useContextDropdown();

  const [value, setValue] = useState<DropdownOptionValue | null>(
    props.options?.find((opt) => opt.value === props.value) || null
  );

  const { refs, floatingStyles, context } = useFloating({
    open,
    onOpenChange: setOpen,
    whileElementsMounted: autoUpdate,
    middleware: [offset(8), shift(), flip()]
  })

  const click = useClick(context);
  const dismiss = useDismiss(context, {
    outsidePress: false,
    bubbles: {
      escapeKey: true
    },
  })

  const { getFloatingProps } = useInteractions([click, dismiss]);
  const mergerParentRefs = useMergedRef<HTMLDivElement>(refs.setReference, ref);
  const mergedChildRefs = useMergedRef<HTMLDivElement>(dropdownRef, refs.setFloating)

  const handleOptionClick = (option: DropdownOptionValue) => {
    setValue(option);
    props.onChange(option);
    closeDropdown();
  }

  const onParentClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    return open ? closeDropdown() : openDropdown()
  }

  return (
    <div
      ref={mergerParentRefs}
      className={cn("flex flex-col gap-2 relative", props.className)}
    >
      <>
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
              onClick={onParentClick}
            >
              {props.children ? props.children : value ? value.label : placeholder}
            </Button>
          )
        }
      </>

      {open ? (
        <div
          {...getFloatingProps()}
          ref={mergedChildRefs}
          style={floatingStyles}
          className={cn("w-full max-h-[250px] flex flex-col rounded-[8px] border border-black/10 dark:border-dark-border bg-natural-gradient dark:bg-dark-natural-gradient shadow-primary overflow-auto dark:shadow-2xl z-20 origin-top", props.dropdownClassName)}
        >
          {
            props.options.map((option, i) => (
              <button
                key={option.value}
                type="button"
                className={cn("border-black/10 dark:border-dark-border py-[8px] px-[10px] text-regular text-text text-left hover:bg-black/5 cursor-pointer dark:text-dark-gray hover:dark:bg-white/10 whitespace-nowrap", props.options.length - 1 !== i && "border-b")}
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