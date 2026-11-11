import type { Meta, StoryObj } from '@storybook/react-vite';
import { Toggle } from './toggle-button';
 
const meta = {
  component: Toggle,
  title: 'Components/Buttons/Toggle',
} satisfies Meta<typeof Toggle>;
 
export default meta;
type Story = StoryObj<typeof meta>;
 
export const Default: Story = {
  args: {
  },
};