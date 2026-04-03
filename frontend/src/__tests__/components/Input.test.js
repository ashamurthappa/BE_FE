import { jsx as _jsx } from "react/jsx-runtime";
/**
 * Input Component Tests
 */
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Input } from '@/components/Input';
describe('Input Component', () => {
    it('renders input with label', () => {
        render(_jsx(Input, { label: "Test Label" }));
        expect(screen.getByLabelText('Test Label')).toBeInTheDocument();
    });
    it('displays error message', () => {
        render(_jsx(Input, { label: "Email", error: "Invalid email" }));
        expect(screen.getByText('Invalid email')).toBeInTheDocument();
    });
    it('updates value on input change', async () => {
        render(_jsx(Input, {}));
        const input = screen.getByRole('textbox');
        await userEvent.type(input, 'test value');
        expect(input.value).toBe('test value');
    });
    it('validates email on blur', async () => {
        render(_jsx(Input, { validation: "email" }));
        const input = screen.getByRole('textbox');
        await userEvent.type(input, 'invalid-email');
        await userEvent.tab();
        expect(screen.getByText(/please enter a valid email/i)).toBeInTheDocument();
    });
    it('shows hint text when provided', () => {
        render(_jsx(Input, { hint: "This is a hint" }));
        expect(screen.getByText('This is a hint')).toBeInTheDocument();
    });
    it('marks field as required', () => {
        render(_jsx(Input, { label: "Email", required: true }));
        expect(screen.getByText('*')).toBeInTheDocument();
    });
});
