import type { Meta, StoryObj } from '@storybook/react-vite';
import { ModalConfirm } from './modal-confirm';
 
const meta = {
  component: ModalConfirm,
  title: 'Components/Modals/Modal Confirm',
} satisfies Meta<typeof ModalConfirm>;
 
export default meta;
type Story = StoryObj<typeof meta>;
 
export const Default: Story = {
  args: {
    open: false,
    loading: false,
    title: "Confirm",
    message: "Are you sure want to do this action ?",
    btnText: "Yes, Confirm",
    onClose: () => {},
    onSubmit: () => {}
  },
};