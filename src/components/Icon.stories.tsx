import type { Meta, StoryObj } from '@storybook/react';

import { Icon } from './Icon';

const meta: Meta<typeof Icon> = {
  title: 'Primitives/Icon',
  component: Icon,
  tags: ['autodocs'],
  args: {
    name: 'sparkle',
    tone: 'accent',
    size: 'md',
    label: 'Sparkle icon',
  },
};

export default meta;

type Story = StoryObj<typeof Icon>;

export const Playground: Story = {};

export const Gallery: Story = {
  render: () => (
    <div className="flex flex-wrap gap-sm">
      <Icon name="sparkle" tone="accent" label="Sparkle icon" />
      <Icon name="check" tone="success" label="Success icon" />
      <Icon name="info" tone="info" label="Information icon" />
      <Icon name="alert" tone="warning" label="Alert icon" />
      <Icon name="close" tone="muted" label="Close icon" />
      <Icon name="external-link" tone="contrast" label="External link icon" />
      <Icon name="arrow-right" tone="default" label="Arrow right icon" />
    </div>
  ),
};
