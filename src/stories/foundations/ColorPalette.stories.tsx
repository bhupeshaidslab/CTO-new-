import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta = {
  title: 'Foundations/Color Palette',
  parameters: {
    controls: { disable: true },
  },
};

export default meta;

type Story = StoryObj;

const swatches: Array<{ label: string; token: string; description?: string }> = [
  { label: 'Canvas', token: '--color-canvas', description: 'Application background' },
  { label: 'Surface', token: '--color-surface', description: 'Default surface colour' },
  { label: 'Surface Raised', token: '--color-surface-raised', description: 'Cards, panels, inputs' },
  { label: 'Surface Elevated', token: '--color-surface-elevated', description: 'Popovers, modals' },
  { label: 'Border', token: '--color-border' },
  { label: 'Divider', token: '--color-divider' },
  { label: 'Text', token: '--color-text' },
  { label: 'Text Subtle', token: '--color-text-subtle' },
  { label: 'Text Muted', token: '--color-text-muted' },
  { label: 'Primary', token: '--color-primary' },
  { label: 'Accent', token: '--color-accent' },
  { label: 'Success', token: '--color-success' },
  { label: 'Warning', token: '--color-warning' },
  { label: 'Danger', token: '--color-danger' },
  { label: 'Info', token: '--color-info' },
];

const Swatch = ({ label, token, description }: (typeof swatches)[number]) => (
  <div className="flex items-center justify-between rounded-md border border-divider bg-surface-raised p-sm">
    <div className="flex items-center gap-sm">
      <span
        className="h-12 w-12 rounded-md border border-divider shadow-sm"
        style={{ backgroundColor: `var(${token})` }}
      />
      <div>
        <p className="text-sm font-medium text-content-strong">{label}</p>
        <p className="text-xs text-content-muted">{token}</p>
        {description ? <p className="text-xs text-content-muted">{description}</p> : null}
      </div>
    </div>
  </div>
);

export const Palette: Story = {
  render: () => (
    <div className="space-y-2xs">
      {swatches.map((swatch) => (
        <Swatch key={swatch.token} {...swatch} />
      ))}
    </div>
  ),
};
