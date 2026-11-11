import { create } from 'zustand'

interface ModalStore {
  key: string;
  open: boolean;
  title: string;
  message: string;
}

interface ModalState {
  modals: ModalStore[];
  hideModal: (key: string) => void;
  openModal: (props: { key: string; title?: string; message?: string }) => void;
}

export const useModalStore = create<ModalState>()((set) => ({
  modals: [],
  hideModal: (key: string) => set((state) => {
    const newModals = state.modals.map((m) => {
      if(m.key === key){
        return { ...m, open: false }
      }
      return m;
    })

    return { ...state, modals: newModals }
  }),
  openModal: (props: { key: string; title?: string; message?: string }) => set((state) => {
    if(!state.modals.length){
      const newData = {
        ...state,
        modals: [
          {
            key: props.key,
            open: true,
            title: props.title as string,
            message: props.message as string
          }
        ]
      }
      return newData;
    }
    
    const newModals = state.modals.map((m) => {
      if(m.key === props.key){
        return {
          ...m,
          message: props.message as string,
          open: true
        }
      } else {
        m.key = props.key;
        m.open = true;
        m.title = props.title as string;
        m.message = props.message as string;
        return m;
      }
    })

    return { ...state, modals: newModals }
  }),
}))