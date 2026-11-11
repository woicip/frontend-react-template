import { useState } from "react";

export default function useHide(props: { hide: boolean } = { hide: false }){
  const [hide, setHide] = useState(props.hide);
  return { hide, toggleHide: () => setHide(!hide) };
}