import type { Meta, StoryObj } from '@storybook/react';

import { Button } from './Button';
import { Icon } from './Icon';

const meta: Meta<typeof Button> = {
  title: 'Primitives/Button',
  component: Button,
  tags: ['autodocs'],
  args: {
    children: 'Button label',
    variant: 'primary',
    size: 'md',
  },
  argTypes: {
    icon: {
      control: false,
    },
    onClick: { action: 'clicked' },
  },
  parameters: {
    backgrounds: { default: 'Surface' },
  },
};

export default meta;

type Story = StoryObj<typeof Button>;

export const Primary: Story = {};

export const Secondary: Story = {
  args: {
    variant: 'secondary',
  },
};

export const Ghost: Story = {
  args: {
    variant: 'ghost',
  },
};

export const Destructive: Story = {
  args: {
    variant: 'destructive',
  },
};

export const WithIcon: Story = {
  args: {
    icon: <Icon name="arrow-right" aria-hidden />,
    iconPosition: 'trailing',
  },
};

export const Loading: Story = {
  args: {
    isLoading: true,
  },
};
