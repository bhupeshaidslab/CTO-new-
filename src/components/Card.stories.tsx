import type { Meta, StoryObj } from '@storybook/react';

import { Card } from './Card';
import { Heading } from './Heading';
import { Icon } from './Icon';
import { Text } from './Text';

const meta: Meta<typeof Card> = {
  title: 'Primitives/Card',
  component: Card,
  tags: ['autodocs'],
  args: {
    children: (
      <>
        <Icon name="sparkle" tone="accent" />
        <Heading size="md">Composable card</Heading>
        <Text tone="muted">Use cards to group related content and interactive affordances.</Text>
      </>
    ),
  },
};

export default meta;

type Story = StoryObj<typeof Card>;

export const Playground: Story = {};

export const Tones: Story = {
  render: () => (
    <div className="grid gap-sm md:grid-cols-3">
      <Card tone="default">
        <Heading size="md">Default tone</Heading>
        <Text tone="muted">Surface raised background with border.</Text>
      </Card>
      <Card tone="muted">
        <Heading size="md">Muted tone</Heading>
        <Text tone="muted">Surface background with border.</Text>
      </Card>
      <Card tone="contrast">
        <Heading size="md">Contrast tone</Heading>
        <Text tone="muted">Deeper background without border.</Text>
      </Card>
    </div>
  ),
};

export const Interactive: Story = {
  render: () => (
    <Card interactive tone="default">
      <Heading size="md">Interactive card</Heading>
      <Text tone="muted">Hover or focus to elevate the card.</Text>
    </Card>
  ),
};
