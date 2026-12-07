import ThemeToggle from "./theme-toggle";
import styles from "./construction.module.css";

export default function ConstructionPage() {
  return (
    <div className={styles.page}>
      <a className="skip-link" href="#content">Skip to content</a>
      <header className="site-header">
        <div className={`container header-inner ${styles.header}`}>
          <a className="wordmark" href="./">gapsdev<span>.</span></a>
          <ThemeToggle />
        </div>
      </header>

      <main className={`container ${styles.main}`} id="content">
        <div className={styles.copy}>
          <h1>Under <span>construction.</span></h1>
          <p className="hero-description">
            My portfolio is getting an update, and the cats are supervising. Check back soon!
          </p>
          <a className="button-primary" href="mailto:gapsdeveloper@gmail.com">
            Get in touch <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className={styles.illustration} aria-hidden="true">
          <div className={styles.backdrop} />
          <div className={styles.crew}>
            {[styles.black, styles.tuxedo, styles.grey].map((coat) => (
              <div className={`${styles.cat} ${coat}`} key={coat}>
                <div className={styles.ears}><i /><i /></div>
                <div className={styles.face}>
                  <div className={styles.eyes}><i /><i /></div>
                  <div className={styles.muzzle}><i /></div>
                </div>
              </div>
            ))}
            <div className={styles.barrier}><i /><i /></div>
          </div>
        </div>
      </main>

      <footer className={`container ${styles.footer}`}>
        <div className="footer-meta">
          <span>© {new Date().getFullYear()} Sheera Mae Beltran</span>
          <a className="text-link" href="https://www.linkedin.com/in/gapsdev/" target="_blank" rel="noreferrer">
            LinkedIn <span aria-hidden="true">↗</span>
          </a>
        </div>
      </footer>
    </div>
  );
}
