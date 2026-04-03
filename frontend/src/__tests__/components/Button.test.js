import { jsx as _jsx } from "react/jsx-runtime";
/**
 * Button Component Tests
 */
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button } from '@/components/Button';
describe('Button Component', () => {
    it('renders button with text', () => {
        render(_jsx(Button, { children: "Click me" }));
        expect(screen.getByText('Click me')).toBeInTheDocument();
    });
    it('calls onClick handler when clicked', async () => {
        const handleClick = jest.fn();
        render(_jsx(Button, { onClick: handleClick, children: "Click me" }));
        const button = screen.getByText('Click me');
        await userEvent.click(button);
        expect(handleClick).toHaveBeenCalledTimes(1);
    });
    it('is disabled when disabled prop is true', () => {
        render(_jsx(Button, { disabled: true, children: "Click me" }));
        expect(screen.getByText('Click me')).toBeDisabled();
    });
    it('shows loading state', () => {
        render(_jsx(Button, { isLoading: true, children: "Click me" }));
        expect(screen.getByRole('button')).toBeDisabled();
    });
    it('renders with different variants', () => {
        const { rerender } = render(_jsx(Button, { variant: "primary", children: "Click" }));
        expect(screen.getByRole('button')).toHaveClass('bg-blue-600');
        rerender(_jsx(Button, { variant: "danger", children: "Click" }));
        expect(screen.getByRole('button')).toHaveClass('bg-red-600');
    });
    it('renders with different sizes', () => {
        const { rerender } = render(_jsx(Button, { size: "sm", children: "Click" }));
        expect(screen.getByRole('button')).toHaveClass('px-3');
        rerender(_jsx(Button, { size: "lg", children: "Click" }));
        expect(screen.getByRole('button')).toHaveClass('px-6');
    });
});
