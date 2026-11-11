import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from './button';
import { ChevronDownIcon } from 'lucide-react';

const meta = {
  component: Button,
  title: 'Components/Buttons/Button',
  args: {
    children: 'Button',
    variant: 'primary',
    size: 'large',
    disabled: false,
    dropdown: false,
    mode: 'closed',
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'disabled', 'danger'],
    },
    size: {
      control: 'select',
      options: ['large', 'medium', 'small'],
    },
    disabled: {
      control: 'boolean',
    },
    dropdown: {
      control: 'boolean',
    },
    mode: {
      control: 'select',
      options: ['open', 'closed'],
    },
    icon: {
      control: false, // handled manually in stories
    },
  },
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithIcon: Story = {
  args: {
    icon: <ChevronDownIcon />,
    children: 'With Icon',
  },
};

export const DropdownClosed: Story = {
  args: {
    dropdown: true,
    mode: 'closed',
    children: 'Dropdown',
  },
};

export const DropdownOpen: Story = {
  args: {
    dropdown: true,
    mode: 'open',
    children: 'Dropdown Open',
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
    variant: 'primary',
    children: 'Disabled',
  },
};

export const Danger: Story = {
  args: {
    variant: 'danger',
    children: 'Delete',
  },
};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="danger">Danger</Button>
      <Button disabled>Disabled</Button>
    </div>
  ),
};

export const AllSizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
      <Button size="large">Large</Button>
      <Button size="medium">Medium</Button>
      <Button size="small">Small</Button>
    </div>
  ),
};