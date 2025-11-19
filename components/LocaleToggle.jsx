import { useRouter } from 'next/router'
import styles from './ThemeToggle.module.css'

export default function LocaleToggle() {
  const router = useRouter()
  
  // Получаем текущую локаль из пути
  const pathSegments = router.asPath.split('/').filter(Boolean)
  const currentLocale = pathSegments[0] === 'en' || pathSegments[0] === 'ru' 
    ? pathSegments[0] 
    : 'ru'
  
  const toggleLocale = () => {
    const newLocale = currentLocale === 'ru' ? 'en' : 'ru'
    
    // Получаем путь без префикса локали
    let pathWithoutLocale = router.asPath
    if (pathSegments[0] === 'en' || pathSegments[0] === 'ru') {
      pathWithoutLocale = '/' + pathSegments.slice(1).join('/')
    }
    
    // Если путь пустой, используем корневой путь
    if (pathWithoutLocale === '/') {
      pathWithoutLocale = ''
    }
    
    // Переходим на новый путь с новой локалью
    router.push(`/${newLocale}${pathWithoutLocale}`)
  }

  return (
    <button 
      type="button"
      className={styles.toggleButton}
      onClick={toggleLocale}
      aria-label="Переключить язык"
    >
      {currentLocale === 'ru' ? 'EN' : 'RU'} | {currentLocale === 'ru' ? 'RU' : 'EN'}
    </button>
  )
}

