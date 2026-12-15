import React, { useState, useEffect, useRef } from 'react';
import ThemeContext from './themeContextValue';
import { getStoredItem, setStoredItem } from '../utils/storage';

export default function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => getStoredItem('theme', 'light'));
  const transitionTimerRef = useRef(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    setStoredItem('theme', theme);
  }, [theme]);

  useEffect(() => () => {
    if (transitionTimerRef.current) {
      clearTimeout(transitionTimerRef.current);
    }
  }, []);

  const toggleTheme = () => {
    if (transitionTimerRef.current) {
      clearTimeout(transitionTimerRef.current);
    }
    document.documentElement.classList.add('no-transitions');
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));

    transitionTimerRef.current = setTimeout(() => {
      document.documentElement.classList.remove('no-transitions');
      transitionTimerRef.current = null;
    }, 50);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
