import type { Meta, StoryObj } from '@storybook/react-vite';
import { Input } from './input';

const meta = {
  component: Input,
  title: 'Components/Inputs/Input',
} satisfies Meta<typeof Input>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    placeholder: "Your username",
    type: "text",
    label: "Username"
  }
};

export const Password: Story = {
  args: {
    type: "password",
    label: "Insert Password",
    placeholder: "Your password"
  }
}

export const Number: Story = {
  args: {
    type: "number",
    label: "Insert Age",
    placeholder: "Your age"
  }
}

export const File: Story = {
  args: {
    type: "file",
    label: "Upload File",
  }
}