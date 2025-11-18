import styles from './Header.module.css'
import ThemeToggle from '../ThemeToggle'

export default function Header() {
    return (
      <>
        <div className={styles.wrapper}>

            <div className={styles.info}>
                <div className={styles.name}>Brown Agency</div>
                <div className={styles.todo}>
                    <span className={styles.but}>Backend Integration</span>
                    <span className={styles.but}>Frontend Development</span>
                    <span className={styles.but}>EN | RU</span>
                    <ThemeToggle />
                </div>
            </div>

        </div>
      </>
    )
  }
