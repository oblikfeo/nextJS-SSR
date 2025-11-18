import { useEffect, useState } from 'react';
import styles from './ThemeToggle.module.css';
import headerStyles from './Header/Header.module.css';

export default function ThemeToggle() {
  const [theme, setTheme] = useState('light');
  const [mounted, setMounted] = useState(false);
  const [isSwitching, setIsSwitching] = useState(false);

  useEffect(() => {
    const themeFromDoc = document.documentElement.getAttribute('data-theme');
    const currentTheme = themeFromDoc || localStorage.getItem('theme') || 'light';
    setTheme(currentTheme);
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    setIsSwitching(true);
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
    
    setTimeout(() => {
      setIsSwitching(false);
    }, 600);
  };

  if (!mounted) {
    return <span className={headerStyles.but}>dark | light</span>;
  }

  return (
    <button 
      type="button"
      className={`${styles.toggleButton} ${isSwitching ? styles.switching : ''}`}
      onClick={toggleTheme}
    >
      {theme === 'light' ? 'dark' : 'light'} | {theme === 'light' ? 'light' : 'dark'}
    </button>
  );
}

