import type { Meta, StoryObj } from '@storybook/react';

import { Link } from './Link';

const meta: Meta<typeof Link> = {
  title: 'Primitives/Link',
  component: Link,
  tags: ['autodocs'],
  args: {
    children: 'Explore documentation',
    href: '#',
    variant: 'primary',
    underline: 'hover',
  },
};

export default meta;

type Story = StoryObj<typeof Link>;

export const Primary: Story = {};

export const Subtle: Story = {
  args: {
    variant: 'subtle',
  },
};

export const Contrast: Story = {
  args: {
    variant: 'contrast',
    underline: 'always',
  },
};

export const WithoutUnderline: Story = {
  args: {
    underline: 'never',
  },
};
