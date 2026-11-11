import { create } from "zustand";
import { persist } from "zustand/middleware";

interface HideState {
  hide: boolean;
  toggleHide: () => void;
  toggleShow: () => void;
}

const useHideStore = create<HideState>()(
  persist(
    (set) => ({
      hide: false,
      toggleHide: () => set(() => ({ hide: true })),
      toggleShow: () => set(() => ({ hide: false })),
    }),
    {
      name: "hide-storage",
    }
  )
);

export { useHideStore };