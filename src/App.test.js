import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the MovieDux subtitle', () => {
  render(<App />);

  expect(screen.getByText(/It's time for popcorn!/i)).toBeInTheDocument();
});
