import { useModalStore } from "@/store/modal-store"

type UseModalOptions = {
  title?: string;
  message?: string;
}

export const useModal = (key: string, options?: UseModalOptions) => {
  const modalStore = useModalStore();
  const openModal = (opt?: UseModalOptions) => {
    modalStore.openModal({ key, title: opt?.title || options?.title, message: opt?.message || options?.message });
  }

  const hideModal = () => {
    modalStore.hideModal(key);
  }
  
  const open = modalStore.modals.find((m) => m.key === key)?.open || false;
  const title = modalStore.modals.find((m) => m.key === key)?.title || "";
  const message = modalStore.modals.find((m) => m.key === key)?.message || "";

  return {
    open,
    title,
    message,
    openModal,
    hideModal,
  }
} 