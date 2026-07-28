import { render, screen } from '@testing-library/react';
import App from './App';

jest.mock('react-markdown', () => ({ children }) => children);

test('renders portfolio navigation', () => {
  render(<App />);
  const linkElement = screen.getByText(/about me/i);
  expect(linkElement).toBeInTheDocument();
});
