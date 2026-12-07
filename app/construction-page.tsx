import ThemeToggle from "./theme-toggle";
import PixelCat from "./pixel-cat";
import styles from "./construction.module.css";

export default function ConstructionPage() {
  return (
    <div className={styles.page}>
      <a className="skip-link" href="#content">Skip to content</a>
      <header className="site-header">
        <div className={`container header-inner ${styles.header}`}>
          <a className={`wordmark ${styles.brand}`} href="./">
            <span className={styles.brandName}>gapsdev<span>.</span></span>
            <PixelCat coat="black" className={styles.miniCat} />
          </a>
          <div className={styles.themeControl}>
            <ThemeToggle />
            <PixelCat coat="tuxedo" className={styles.miniCat} />
          </div>
        </div>
      </header>

      <main className={`container ${styles.main}`} id="content">
        <div className={styles.copy}>
          <h1>
            <span className={styles.headingLine}>Under <PixelCat coat="tuxedo" className={styles.miniCat} /></span>{" "}
            <span className={styles.headingAccent}>construction.</span>
          </h1>
          <p className="hero-description">
            My portfolio is getting an update, and the cats are supervising. Check back soon!
          </p>
          <a className={`button-primary ${styles.contact}`} href="mailto:gapsdeveloper@gmail.com">
            Get in touch <PixelCat coat="grey" className={styles.miniCat} />
          </a>
        </div>

        <div className={styles.illustration} role="img" aria-label="Black, grey, and tuxedo cats peeking over a construction barrier">
          <div className={styles.backdrop} />
          <div className={styles.crew}>
            {(["black", "tuxedo", "grey"] as const).map((coat) => (
              <PixelCat coat={coat} className={styles.cat} key={coat} />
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
