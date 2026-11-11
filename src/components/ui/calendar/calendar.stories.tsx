import type { Meta, StoryObj } from '@storybook/react-vite';
import { DatePicker } from './date-picker';
 
const meta = {
  component: DatePicker,
  title: 'Components/DatePicker',
} satisfies Meta<typeof DatePicker>;
 
export default meta;
type Story = StoryObj<typeof meta>;
 
export const Default: Story = {
};

export const DateRange: Story = {
  args: {
    dateRange: true
  }
}