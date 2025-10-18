import type { Meta, StoryObj } from '@storybook/react';

import { Heading } from './Heading';

const meta: Meta<typeof Heading> = {
  title: 'Primitives/Heading',
  component: Heading,
  tags: ['autodocs'],
  args: {
    children: 'Design system heading',
    size: 'lg',
    tone: 'default',
  },
};

export default meta;

type Story = StoryObj<typeof Heading>;

export const Playground: Story = {};

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col gap-sm">
      <Heading size="xs">Heading XS</Heading>
      <Heading size="sm">Heading SM</Heading>
      <Heading size="md">Heading MD</Heading>
      <Heading size="lg">Heading LG</Heading>
      <Heading size="xl">Heading XL</Heading>
      <Heading size="2xl">Heading 2XL</Heading>
      <Heading size="3xl">Heading 3XL</Heading>
      <Heading size="4xl">Heading 4XL</Heading>
    </div>
  ),
};

export const Tones: Story = {
  render: () => (
    <div className="flex flex-col gap-sm">
      <Heading tone="default">Default tone</Heading>
      <Heading tone="muted">Muted tone</Heading>
      <Heading tone="primary">Primary tone</Heading>
      <Heading tone="accent">Accent tone</Heading>
      <Heading tone="inverted" className="bg-primary px-md py-sm">
        Inverted tone on primary
      </Heading>
    </div>
  ),
};
