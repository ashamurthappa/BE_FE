import { jsx as _jsx } from "react/jsx-runtime";
import { ThemeProvider } from '@/components/ThemeProvider';
import { Router } from './Router';
import '@/styles/index.css';
const App = () => {
    return (_jsx(ThemeProvider, { children: _jsx(Router, {}) }));
};
export default App;
