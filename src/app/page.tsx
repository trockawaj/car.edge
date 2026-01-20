import Header from "@/components/Header";
import Footer from "@/components/Footer";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.wrapper}>
      <Header />
      <main className={styles.main}>
        {/* HERO SECTION */}
        <section className={styles.hero}>
          <div className={`container ${styles.heroContainer}`}>
            <div className={styles.heroContent}>
              <h1 className={styles.heroTitle}>
                <span className={styles.heroMain}>CAR EDGE</span>
                <span className={styles.heroSub}>RENOVATION & CUSTOM</span>
              </h1>
              <p className={styles.heroDesc}>
                Create your own space, anywhere you go.
              </p>
              <div className={styles.heroActions}>
                <a href="/lineup" className="btn btn-primary">VIEW LINEUP</a>
              </div>
            </div>
          </div>
        </section>

        {/* CONCEPT SECTION (Placeholder) */}
        <section className={`container ${styles.section}`}>
          <h2 className="title-section">3 POINTS</h2>
          <div className="grid-3">
            <div className={styles.featureCard}>
              <h3>01. DESIGN</h3>
              <p>Sophisticated interior design like a hotel room.</p>
            </div>
            <div className={styles.featureCard}>
              <h3>02. FUNCTION</h3>
              <p>Practical features for sleeping and living comfortably.</p>
            </div>
            <div className={styles.featureCard}>
              <h3>03. QUALITY</h3>
              <p>High quality materials and craftsmanship.</p>
            </div>
          </div>
        </section>

        {/* LINEUP PREVIEW */}
        <section className={styles.graySection}>
          <div className="container">
            <h2 className="title-section">LINEUP</h2>
            <div className="grid-3">
              {/* Placeholder Cards */}
              {[1, 2, 3].map((i) => (
                <div key={i} className={styles.carCard}>
                  <div className={styles.cardImagePlaceholder} />
                  <div className={styles.cardContent}>
                    <h3 className={styles.cardTitle}>NH#0{i}</h3>
                    <p className={styles.cardSpec}>Hiace Standard / P:5 S:2</p>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ textAlign: 'center', marginTop: '40px' }}>
              <a href="/lineup" className="btn btn-outline">VIEW ALL</a>
            </div>
          </div>
        </section>

        {/* PARTS SECTION (New) */}
        <section className={`container ${styles.section}`}>
          <h2 className="title-section">CUSTOM PARTS</h2>
          <div className={styles.partsBanner}>
            <h3>Enhance your vehicle</h3>
            <p>Original custom parts to make your journey more comfortable.</p>
            <a href="/parts" className="btn btn-primary" style={{ marginTop: '20px' }}>VIEW PARTS</a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
