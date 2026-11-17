import { useTheme } from "@/context/theme-context";
import { cn } from "@/utils/cn";
import Select, { type ActionMeta, type GroupBase, type OnChangeValue, type OptionProps, type OptionsOrGroups } from "react-select";

// /**
//  * Represents a select option in a select component.
//  *
//  * @example
//  * const option: Option = {
//  *   label: 'This Week',
//  *   value: 'this_week',
//  *   isDisabled: false
//  * };
//  */
export interface Option {
  value: string;
  label: string;
  isDisabled?: boolean;
  icon?: string;
}

// /**
//  * Custom Option component for Select Search
//  */
const Option = (props: OptionProps<{ value: string; label: string; icon?: string }>) => {
  const index = props.options.findIndex(v => v.label === props.data.label)
  const lastIndex = index === props.options.length-1

  return (
    <>
      <div
        ref={props.innerRef}
        className={cn(
          "w-full py-2.5 px-2.5 text-text dark:text-dark-gray cursor-pointer flex items-center gap-2",
          props.isSelected ? "bg-primary-gradient hover:bg-primary text-white" :
            !props.isDisabled ? "hover:bg-primary-gradient hover:text-white" : "",
          props.isDisabled ? "cursor-not-allowed opacity-40" : ""
        )}
        {...props.innerProps}
      >
        {props.data.icon && <img src={props.data.icon} className="w-[25px] h-[25px]" />}
        {props.children}
      </div>
      {!lastIndex ? <div className="h-[1px] bg-black/10 dark:bg-white/10" /> : null }
    </>
  )
}

export type IsMulti = false;
export interface SelectSearchProps {
  value?: Option | null;
  className?: string;
  placeholder?: string;
  options: OptionsOrGroups<Option, GroupBase<Option>>;
  onChange?: (
    value: OnChangeValue<Option, IsMulti>,
    actionMeta: ActionMeta<Option>
  ) => void;
}

/**
 * A basic button component that supports a loading state and keyboard accessibility.
 *
 * @example
 * <SelectSearch
 *   options={[
 *     { label: "Active", value: "active" },
 *     { label: "Inactive", value: "inactive" }
 *   ]}
 *   className="w-[170px]"
 *   placeholder="Select Status"
 *   onChange={() => null}
 * />
 */
export function SelectSearch({
  value,
  className,
  options,
  placeholder = "Select an option",
  onChange
}: SelectSearchProps) {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div>
      <Select<Option>
        unstyled
        isClearable
        options={options}
        components={{ Option }}
        placeholder={placeholder}
        onChange={onChange}
        value={value}
        className={cn(
          "w-[400px] bg-natural-gradient text-left dark:bg-dark-natural-gradient dark:text-dark-gray shadow-primary dark:hover hover:shadow-hover rounded-[8px] transition-all active:scale-[.99] cursor-pointer",
          className
        )}
        menuPosition="fixed"
        menuPortalTarget={document.body}
        styles={{
          // option: (base, state) => {
          //   return {
          //     ...base,
          //     cursor: state.isDisabled ? 'not-allowed' : 'pointer',
          //     borderBottom: '1px solid #e5e7eb'
          //   }
          // },
          control: (base, state) => ({
            ...base,
            padding: "8px 12px",
            borderRadius: "10px",
            border: state.isFocused
              ? "1px solid #5D80EA"
              : isDark
                ? "1px solid #404040"
                : "1px solid #E0E0E0",
          }),
          menuList: (base) => ({
            ...base,
            width: "full",
            backgroundColor: isDark ? "#1E1E1E" : "white",
            // padding: "4px",
            borderRadius: "8px",
            border: isDark ? "1px solid #404040" : "1px solid #E0E0E0",
            boxShadow: "0px 1px 2px rgba(0, 0, 0, 0.05)",
            top: "5px",
          }),
          menuPortal: (base) => ({
            ...base,
            zIndex: 9999
          })
        }}
      />
    </div>
  );
}

export function RSelect() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const options = [
    { value: 'chocolate', label: 'Chocolate' },
    { value: 'strawberry', label: 'Strawberry' },
    { value: 'vanilla', label: 'Vanilla' },
  ]

  return (
    <div>
      <Select
        unstyled
        isClearable
        options={options}
        components={{ Option }}
        placeholder="Select an option"
        className="w-[400px] bg-natural-gradient dark:bg-dark-natural-gradient dark:text-dark-gray shadow-primary hover:shadow-hover rounded-[10px] transition-all"
        styles={{
          control: (base, state) => ({
            ...base,
            padding: '10px 12px',
            borderRadius: '10px',
            border: state.isFocused ? '1px solid #5D80EA' : isDark ? '1px solid #303030' : '1px solid #E5E5E5',
          }),
          menuList: (base) => ({
            ...base,
            width: 'full',
            backgroundColor: isDark ? '#1E1E1E' : 'white',
            padding: '4px',
            borderRadius: '10px',
            border: isDark ? '1px solid #303030' : '1px solid #E5E5E5',
            boxShadow: '0px 1px 2px rgba(0, 0, 0, 0.05)',
            top: '5px',
          }),
        }}
      />
    </div>
  )
}