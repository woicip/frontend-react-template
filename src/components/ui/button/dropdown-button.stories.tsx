import type { Meta, StoryObj } from '@storybook/react-vite';
import { DropdownButton } from './dropdown-button';
 
const meta = {
  component: DropdownButton,
  title: 'Components/Buttons/DropdownButton',
} satisfies Meta<typeof DropdownButton>;
 
export default meta;
type Story = StoryObj<typeof meta>;
 
export const Default: Story = {
  args: {
    options: [
      { label: "This Week", value: "this_week" },
      { label: "Last Week", value: "last_week" },
      { label: "This Month", value: "this_month" },
      { label: "Last Month", value: "last_month" },
      { label: "This Year", value: "this_year" },
      { label: "Last Year", value: "last_year" },
    ],
    onChange: (option) => console.log(option),
    children: "Filter by date",
    className: "w-[250px]"
  },
};