/**
 * Main App Entry Point
 */

import React from 'react';
import { ThemeProvider } from '@/components/ThemeProvider';
import { Router } from './Router';
import '@/styles/index.css';

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <Router />
    </ThemeProvider>
  );
};

export default App;
