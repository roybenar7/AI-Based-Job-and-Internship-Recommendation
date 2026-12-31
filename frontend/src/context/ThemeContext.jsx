import { createContext, useContext, useEffect, useRef, useState } from 'react';

const KEY = 'cc_theme';
const ThemeContext = createContext(null);

function savedTheme() {
  try { return localStorage.getItem(KEY) === 'dark' ? 'dark' : 'light'; }
  catch { return 'light'; }
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(savedTheme);
  const timer = useRef();

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem(KEY, theme); } catch { /* theme still works for this visit */ }
  }, [theme]);

  function toggleTheme() {
    const root = document.documentElement;
    root.classList.add('theme-transition');
    clearTimeout(timer.current);
    timer.current = setTimeout(() => root.classList.remove('theme-transition'), 300);
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'));
  }

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>;
}

export const useTheme = () => useContext(ThemeContext);
