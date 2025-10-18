import type { Preview } from '@storybook/react';

import '../src/index.css';

const preview: Preview = {
  decorators: [
    (Story) => (
      <div className="min-h-screen bg-canvas text-content antialiased">
        <div className="mx-auto max-w-content-xl px-md py-lg">
          <Story />
        </div>
      </div>
    ),
  ],
  parameters: {
    actions: { argTypesRegex: '^on[A-Z].*' },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },
    layout: 'fullscreen',
    backgrounds: {
      default: 'Canvas',
      values: [
        { name: 'Canvas', value: '#111113' },
        { name: 'Surface', value: '#18191d' },
        { name: 'Contrast', value: '#1a214f' },
      ],
    },
  },
};

export default preview;
