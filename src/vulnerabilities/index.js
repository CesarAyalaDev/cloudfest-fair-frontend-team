import { createRoot } from 'react-dom/client';
import Vulnerabilities from './Vulnerabilities';
import './vulnerabilities.css';

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('fair-security-vulnerabilities-root');

  if (container) {
    const root = createRoot(container);
    root.render(<Vulnerabilities />);
  }
});
