import { render, screen } from '@testing-library/react';
import Home from '../../pages/Home.jsx';

test('Home renders heading and text', () => {
  render(<Home />);
  expect(screen.getByRole('heading', { name: /welcome to the sample app/i })).toBeInTheDocument();
  expect(screen.getByText(/this is the home page/i)).toBeInTheDocument();
});
