import type { Meta, StoryObj } from '@storybook/react-vite';
import { Accordion } from './accordion';
 
const meta = {
  component: Accordion,
  title: 'Components/Accordion',
} satisfies Meta<typeof Accordion>;
 
export default meta;
type Story = StoryObj<typeof meta>;
 
export const Default: Story = {
  args: {
    datalist: [
      {
        title: "What makes this product different from competitors?",
        content: "It depends."
      },
      {
        title: "How long does setup take?",
        content: "It depends."
      },
      {
        title: "Can I integrate this with my existing tools?",
        content: "It depends."
      },
      {
        title: "What's included in the free plan?",
        content: "It depends."
      },
    ]
  },
};