/**
 * Input Component Tests
 */

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Input } from '@/components/Input';

describe('Input Component', () => {
  it('renders input with label', () => {
    render(<Input label="Test Label" />);
    expect(screen.getByLabelText('Test Label')).toBeInTheDocument();
  });

  it('displays error message', () => {
    render(<Input label="Email" error="Invalid email" />);
    expect(screen.getByText('Invalid email')).toBeInTheDocument();
  });

  it('updates value on input change', async () => {
    render(<Input />);
    const input = screen.getByRole('textbox') as HTMLInputElement;

    await userEvent.type(input, 'test value');
    expect(input.value).toBe('test value');
  });

  it('validates email on blur', async () => {
    render(<Input validation="email" />);
    const input = screen.getByRole('textbox') as HTMLInputElement;

    await userEvent.type(input, 'invalid-email');
    await userEvent.tab();

    expect(screen.getByText(/please enter a valid email/i)).toBeInTheDocument();
  });

  it('shows hint text when provided', () => {
    render(<Input hint="This is a hint" />);
    expect(screen.getByText('This is a hint')).toBeInTheDocument();
  });

  it('marks field as required', () => {
    render(<Input label="Email" required />);
    expect(screen.getByText('*')).toBeInTheDocument();
  });
});
