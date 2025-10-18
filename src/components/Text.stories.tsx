import type { Meta, StoryObj } from '@storybook/react';

import { Text } from './Text';

const meta: Meta<typeof Text> = {
  title: 'Primitives/Text',
  component: Text,
  tags: ['autodocs'],
  args: {
    children: 'Accessible body copy for dark UI surfaces with balanced contrast.',
    size: 'md',
    tone: 'default',
  },
};

export default meta;

type Story = StoryObj<typeof Text>;

export const Playground: Story = {};

export const Sizes: Story = {
  render: () => (
    <div className="space-y-2xs">
      <Text size="xs">Text XS</Text>
      <Text size="sm">Text SM</Text>
      <Text size="md">Text MD</Text>
      <Text size="lg">Text LG</Text>
      <Text size="xl">Text XL</Text>
    </div>
  ),
};

export const Tones: Story = {
  render: () => (
    <div className="space-y-2xs">
      <Text tone="default">Default tone</Text>
      <Text tone="muted">Muted tone</Text>
      <Text tone="subtle">Subtle tone</Text>
      <Text tone="contrast">Contrast tone</Text>
      <Text tone="success">Success tone</Text>
      <Text tone="warning">Warning tone</Text>
      <Text tone="danger">Danger tone</Text>
      <Text tone="info">Info tone</Text>
    </div>
  ),
};
