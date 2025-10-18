import type { Meta, StoryObj } from '@storybook/react';

import { Container } from './Container';
import { Heading } from './Heading';
import { Text } from './Text';

const meta: Meta<typeof Container> = {
  title: 'Layout/Container',
  component: Container,
  tags: ['autodocs'],
  args: {
    size: 'lg',
    bleed: false,
    children: (
      <div className="space-y-sm">
        <Heading size="md">Container</Heading>
        <Text tone="muted">
          Containers center content and enforce a consistent reading width while allowing responsive padding along the viewport edge.
        </Text>
      </div>
    ),
  },
};

export default meta;

type Story = StoryObj<typeof Container>;

export const Playground: Story = {};

export const Sizes: Story = {
  render: () => (
    <div className="space-y-sm">
      <Container size="sm" className="bg-surface-raised rounded-lg p-sm">
        <Text>Small container (sm)</Text>
      </Container>
      <Container size="md" className="bg-surface-raised rounded-lg p-sm">
        <Text>Medium container (md)</Text>
      </Container>
      <Container size="lg" className="bg-surface-raised rounded-lg p-sm">
        <Text>Large container (lg)</Text>
      </Container>
      <Container size="xl" className="bg-surface-raised rounded-lg p-sm">
        <Text>Extra large container (xl)</Text>
      </Container>
    </div>
  ),
};
