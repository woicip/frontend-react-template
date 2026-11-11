import type { Meta, StoryObj } from '@storybook/react-vite';

import Iframe from './iframe';

const meta = {
  component: Iframe,
  title: 'Components/Iframe',
} satisfies Meta<typeof Iframe>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    src: "https://www.youtube.com/embed/ffruQDmgmzw?si=LQe0Xrkj0DH42WKP",
    width: "100%",
    height: "500px"
  }
};