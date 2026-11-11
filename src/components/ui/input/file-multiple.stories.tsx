import type { Meta, StoryObj } from '@storybook/react-vite';
import { InputMultipleFileDrop } from './file-multiple-drop';

const meta = {
  component: InputMultipleFileDrop,
  title: 'Components/Inputs/File Multiple Dropzone',
} satisfies Meta<typeof InputMultipleFileDrop>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    value: null,
    onChange: () => {},
    onRemove: () => {},
    onRemoveAll: () => {},
    errors: {}
  }
};