import styles from './Contacts.module.css'

export default function Contacts() {
    return (
      <>
        <div className={styles.wrapper}>
            <div className={styles.instr}>[ Introduction ]</div>
            <div className={styles.content}>
              <div className={styles.left}>
                Brown Agency is a full-cycle web development team. <br />
                We design, build, and launch digital products – from idea to production.<br />
                Everything your brand <br />
                needs to go online and grow.
              </div>
              <div className={styles.right}>
                <div className={styles.up}>
                  <h2>Problem</h2>
                  <div className={styles.text}>
                    Businesses often waste time and money working with separate teams for design, frontend, and backend. <br />
                    As a result, projects lose consistency, deadlines stretch, and the final product doesn’t match expectations.
                  </div>
                </div>
                <div className={styles.down}>
                  <h2>Solution</h2>
                  <div className={styles.text}>
                    We bring everything together — design, frontend, and backend – in one team. <br />
                    This means clear communication, faster delivery, and a product where every part works perfectly together. <br />
                    From idea to launch – one process, one team, one result.
                  </div>
                </div>
              </div>
            </div>
            <div className={styles.footer}>
                <div className={styles.line}></div>
                <div className={styles.slide}>
                    <span>02:Contacts</span>
                    <span>2026</span>
                </div>
            </div>
        </div>
      </>
    )
  }
