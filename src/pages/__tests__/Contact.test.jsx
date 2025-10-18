import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Contact from '../../pages/Contact.jsx';

test('Contact form submits and shows success message', async () => {
  const user = userEvent.setup();
  render(<Contact />);

  await user.type(screen.getByLabelText(/name/i), 'Jamie');
  await user.type(screen.getByLabelText(/email/i), 'jamie@example.com');
  await user.type(screen.getByLabelText(/message/i), 'Need help');

  await user.click(screen.getByRole('button', { name: /send/i }));

  expect(screen.getByRole('status')).toHaveTextContent(/thank you, jamie!/i);
});
