import { createRoot } from 'react-dom/client';
import Settings from './Settings';
import './settings.css';

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('fair-security-settings-root');

  if (container) {
    const root = createRoot(container);
    root.render(<Settings />);
  }
});
