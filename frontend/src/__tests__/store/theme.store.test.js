/**
 * Theme Store Tests
 */
import { useThemeStore } from '@/store/theme.store';
describe('Theme Store', () => {
    beforeEach(() => {
        localStorage.clear();
        useThemeStore.setState({ theme: 'light' });
    });
    it('initializes with default theme', () => {
        const store = useThemeStore.getState();
        expect(store.theme).toBeDefined();
    });
    it('sets theme correctly', () => {
        const { setTheme } = useThemeStore.getState();
        setTheme('dark');
        let state = useThemeStore.getState();
        expect(state.theme).toBe('dark');
        setTheme('light');
        state = useThemeStore.getState();
        expect(state.theme).toBe('light');
    });
    it('toggles between light and dark themes', () => {
        const { setTheme, toggleTheme } = useThemeStore.getState();
        setTheme('light');
        toggleTheme();
        expect(useThemeStore.getState().theme).toBe('dark');
        toggleTheme();
        expect(useThemeStore.getState().theme).toBe('light');
    });
    it('resolves system theme correctly', () => {
        const { getResolvedTheme } = useThemeStore.getState();
        const resolvedTheme = getResolvedTheme();
        expect(['light', 'dark']).toContain(resolvedTheme);
    });
});
