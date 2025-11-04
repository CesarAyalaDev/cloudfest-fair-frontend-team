import { createRoot } from 'react-dom/client';
import Dashboard from './Dashboard';
import './dashboard.css';

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('fair-security-dashboard-root');

  if (container) {
    const root = createRoot(container);
    root.render(<Dashboard />);
  }
});
