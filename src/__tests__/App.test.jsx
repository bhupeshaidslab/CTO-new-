import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import App from '../App.jsx';

function renderWithRouter(initialEntries = ['/']) {
  return render(
    <MemoryRouter initialEntries={initialEntries}>
      <App />
    </MemoryRouter>
  );
}

describe('App routing and navigation', () => {
  test('renders home by default', () => {
    renderWithRouter(['/']);
    expect(screen.getByRole('heading', { name: /welcome to the sample app/i })).toBeInTheDocument();
  });

  test('navigates to contact and submits the form', async () => {
    const user = userEvent.setup();
    renderWithRouter(['/']);

    await user.click(screen.getByRole('link', { name: /contact/i }));

    expect(screen.getByRole('heading', { name: /contact/i })).toBeInTheDocument();

    await user.type(screen.getByLabelText(/name/i), 'Alex');
    await user.type(screen.getByLabelText(/email/i), 'alex@example.com');
    await user.type(screen.getByLabelText(/message/i), 'Hello there');

    await user.click(screen.getByRole('button', { name: /send/i }));

    expect(screen.getByRole('status')).toHaveTextContent(/thank you, alex!/i);
  });
});
