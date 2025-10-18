import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta = {
  title: 'Foundations/Spacing Scale',
  parameters: {
    controls: { disable: true },
  },
};

export default meta;

type Story = StoryObj;

const spaces: Array<{ label: string; token: string }> = [
  { label: '3XS', token: '--space-1' },
  { label: '2XS', token: '--space-2' },
  { label: 'XS', token: '--space-3' },
  { label: 'SM', token: '--space-4' },
  { label: 'MD', token: '--space-5' },
  { label: 'LG', token: '--space-6' },
  { label: 'XL', token: '--space-7' },
  { label: '2XL', token: '--space-8' },
  { label: '3XL', token: '--space-9' },
  { label: '4XL', token: '--space-10' },
];

const Spacer = ({ label, token }: (typeof spaces)[number]) => (
  <div className="flex items-center gap-sm">
    <div
      className="rounded-full bg-primary"
      style={{ height: '0.5rem', width: `var(${token})` }}
    />
    <div className="text-xs text-content-muted">
      {label} <span className="ml-1 text-[0.65rem] text-content-muted/80">{token}</span>
    </div>
  </div>
);

export const Scale: Story = {
  render: () => (
    <div className="space-y-2xs">
      {spaces.map((space) => (
        <Spacer key={space.token} {...space} />
      ))}
    </div>
  ),
};
