import type { Meta, StoryObj } from '@storybook/react';

import { Heading } from './Heading';
import { Section } from './Section';
import { Text } from './Text';

const meta: Meta<typeof Section> = {
  title: 'Layout/Section',
  component: Section,
  tags: ['autodocs'],
  args: {
    variant: 'default',
    padding: 'md',
    withContainer: true,
    children: (
      <>
        <Heading as="h2" size="lg">
          Section primitive
        </Heading>
        <Text tone="muted">Structure long-form pages using vertical rhythm and background shifts.</Text>
      </>
    ),
  },
};

export default meta;

type Story = StoryObj<typeof Section>;

export const Playground: Story = {};

export const Variants: Story = {
  render: () => (
    <div className="space-y-sm">
      <Section variant="default" padding="sm" withContainer>
        <Heading size="md">Default section</Heading>
      </Section>
      <Section variant="muted" padding="sm" withContainer>
        <Heading size="md">Muted section</Heading>
      </Section>
      <Section variant="contrast" padding="sm" withContainer>
        <Heading size="md">Contrast section</Heading>
      </Section>
      <Section variant="transparent" padding="sm" withContainer>
        <Heading size="md">Transparent section</Heading>
      </Section>
    </div>
  ),
};
