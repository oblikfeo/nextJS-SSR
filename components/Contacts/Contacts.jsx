import { useTranslations } from 'next-intl'
import styles from './Contacts.module.css'

export default function Contacts() {
    const t = useTranslations('contacts')
    
    return (
      <section className={styles.wrapper} aria-labelledby="contacts-heading">
        <h2 id="contacts-heading" className={styles.visuallyHidden}>{t('section')}</h2>
        <div className={styles.instr}>{t('introduction')}</div>
        <div className={styles.content}>
          <div className={styles.left}>
            {t('description').split('\n').map((line, i) => (
              <span key={i}>
                {line}
                {i < t('description').split('\n').length - 1 && <br />}
              </span>
            ))}
          </div>
          <div className={styles.right}>
            <article className={styles.up}>
              <h3>{t('problem.title')}</h3>
              <div className={styles.text}>
                {t('problem.text').split('\n').map((line, i) => (
                  <span key={i}>
                    {line}
                    {i < t('problem.text').split('\n').length - 1 && <br />}
                  </span>
                ))}
              </div>
            </article>
            <article className={styles.down}>
              <h3>{t('solution.title')}</h3>
              <div className={styles.text}>
                {t('solution.text').split('\n').map((line, i) => (
                  <span key={i}>
                    {line}
                    {i < t('solution.text').split('\n').length - 1 && <br />}
                  </span>
                ))}
              </div>
            </article>
          </div>
        </div>
        <div className={styles.footer}>
          <div className={styles.line}></div>
          <div className={styles.slide}>
            <span>{t('section')}</span>
            <span>{t('year')}</span>
          </div>
        </div>
      </section>
    )
  }
