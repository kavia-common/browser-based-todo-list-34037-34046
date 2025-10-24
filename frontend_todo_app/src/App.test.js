import { render, screen } from '@testing-library/react';
import App from './App';

test('renders header and input', () => {
  render(<App />);
  expect(screen.getByRole('banner')).toBeInTheDocument();
  expect(screen.getByLabelText(/Add a task/i)).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /add/i })).toBeInTheDocument();
});
