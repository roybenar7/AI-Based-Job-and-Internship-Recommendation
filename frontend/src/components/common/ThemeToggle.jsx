import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext.jsx';

// Sun = Light Mode is on, moon = Dark Mode is on.
export default function ThemeToggle({ className = '' }) {
  const { theme, toggleTheme } = useTheme();
  const dark = theme === 'dark';
  const Icon = dark ? Moon : Sun;
  const label = dark ? 'Switch to light mode' : 'Switch to dark mode';
  return (
    <button type="button" className={`icon-btn theme-btn ${className}`} onClick={toggleTheme} aria-label={label} title={label}>
      <Icon size={20} />
    </button>
  );
}
