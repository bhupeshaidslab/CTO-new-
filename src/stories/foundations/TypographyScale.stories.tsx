import type { Meta, StoryObj } from '@storybook/react';

import { Heading } from '@/components/Heading';
import { Text } from '@/components/Text';

const meta: Meta = {
  title: 'Foundations/Typography Scale',
  parameters: {
    controls: { disable: true },
  },
};

export default meta;

type Story = StoryObj;

export const Scale: Story = {
  render: () => (
    <div className="space-y-md">
      <section className="space-y-2xs">
        <Heading size="4xl">Heading 4XL</Heading>
        <Text tone="muted">Font size token: --font-size-6xl</Text>
      </section>
      <section className="space-y-2xs">
        <Heading size="3xl">Heading 3XL</Heading>
        <Text tone="muted">Font size token: --font-size-5xl</Text>
      </section>
      <section className="space-y-2xs">
        <Heading size="2xl">Heading 2XL</Heading>
        <Text tone="muted">Font size token: --font-size-4xl</Text>
      </section>
      <section className="space-y-2xs">
        <Heading size="xl">Heading XL</Heading>
        <Text tone="muted">Font size token: --font-size-3xl</Text>
      </section>
      <section className="space-y-2xs">
        <Heading size="lg">Heading LG</Heading>
        <Text tone="muted">Font size token: --font-size-2xl</Text>
      </section>
      <section className="space-y-2xs">
        <Heading size="md">Heading MD</Heading>
        <Text tone="muted">Font size token: --font-size-xl</Text>
      </section>
      <section className="space-y-2xs">
        <Heading size="sm">Heading SM</Heading>
        <Text tone="muted">Font size token: --font-size-lg</Text>
      </section>
      <section className="space-y-2xs">
        <Heading size="xs">Heading XS</Heading>
        <Text tone="muted">Font size token: --font-size-sm</Text>
      </section>
      <section className="space-y-2xs">
        <Text size="xl" weight="semibold">
          Display body XL
        </Text>
        <Text tone="muted">Font size token: --font-size-xl</Text>
      </section>
      <section className="space-y-2xs">
        <Text size="lg">
          Body LG
        </Text>
        <Text tone="muted">Font size token: --font-size-lg</Text>
      </section>
      <section className="space-y-2xs">
        <Text size="md">
          Body MD (default)
        </Text>
        <Text tone="muted">Font size token: --font-size-md</Text>
      </section>
      <section className="space-y-2xs">
        <Text size="sm">
          Body SM
        </Text>
        <Text tone="muted">Font size token: --font-size-sm</Text>
      </section>
      <section className="space-y-2xs">
        <Text size="xs">
          Caption XS
        </Text>
        <Text tone="muted">Font size token: --font-size-xs</Text>
      </section>
    </div>
  ),
};
