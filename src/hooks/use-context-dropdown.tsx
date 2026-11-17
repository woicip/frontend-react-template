import { useRef, useState } from "react";
import useOutsideClick from "./use-outside-click";

/**
 * useContextDropdown for handling open & close dropdown state
 * 
 * - Handle close dropdown when click outside of the target DOM
 * - Handle open & close animation
 *
 * @example
 * const { open, setOpen, ref, subRef, openDropdown, closeDropdown } = useContextDropdown();
 */
export function useContextDropdown() {
  const [open, setOpen] = useState(false);

  const subRef = useRef<HTMLDivElement>(null);
  const ref = useOutsideClick((isOutside) => {
    if (isOutside) {
      closeDropdown()
    }
  })

  const closeDropdown = () => {
    requestAnimationFrame(() => {
      subRef.current?.classList.add("animate-popup-close")
      const handleClose = () => {
        setOpen(false);
        subRef.current?.removeEventListener('animationend', handleClose);
      }
      subRef.current?.addEventListener("animationend", handleClose)
    })
  }

  const openDropdown = () => {
    setOpen(true);
    requestAnimationFrame(() => {
      subRef.current?.classList.add("animate-popup")
      const handleClose = () => {
        subRef.current?.classList.remove("animate-popup-close")
        subRef.current?.removeEventListener('animationend', handleClose);
      }
      subRef.current?.addEventListener("animationend", handleClose)
    })
  }

  return { open, ref, subRef, setOpen, openDropdown, closeDropdown }
}