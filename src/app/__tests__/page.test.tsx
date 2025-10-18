import { render, screen } from '@testing-library/react';

import HomePage from '../page';

describe('HomePage', () => {
  it('renders the hero copy', () => {
    render(<HomePage />);

    expect(screen.getByRole('heading', { name: /next\.js 14/i })).toBeInTheDocument();
    expect(
      screen.getByText(/pre-configured with eslint, prettier, husky, lint-staged, vitest/i)
    ).toBeInTheDocument();
  });
});
