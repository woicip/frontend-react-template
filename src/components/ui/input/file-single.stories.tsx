import type { Meta, StoryObj } from '@storybook/react-vite';
import { InputFileSingleDrop } from './file-single-drop';

const meta = {
  component: InputFileSingleDrop,
  title: 'Components/Inputs/File Single Dropzone',
} satisfies Meta<typeof InputFileSingleDrop>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    value: undefined,
    onChange: () => {},
    onRemove: () => {},
    errors: {}
  }
};