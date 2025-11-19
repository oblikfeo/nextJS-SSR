import { useTranslations } from 'next-intl'
import styles from './Header.module.css'
import ThemeToggle from '../ThemeToggle'
import LocaleToggle from '../LocaleToggle'

export default function Header() {
    const t = useTranslations('header')
    
    return (
      <header className={styles.wrapper} role="banner">
        <div className={styles.info}>
          <div className={styles.name}>{t('name')}</div>
          <nav className={styles.todo} aria-label="Основная навигация">
            <span className={styles.but} aria-label={t('backend')}>{t('backend')}</span>
            <span className={styles.but} aria-label={t('frontend')}>{t('frontend')}</span>
            <LocaleToggle />
            <ThemeToggle />
          </nav>
        </div>
      </header>
    )
  }
