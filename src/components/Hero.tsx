import Link from 'next/link';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero} aria-label="Portada principal">
      {/* Background layers */}
      <div className={styles.bgLayer} />
      <div className={styles.grid} />
      <div className={styles.grain} />

      {/* Accent lines */}
      <div className={styles.accentLeft} />
      <div className={styles.accentRight} />

      <div className={`container ${styles.content}`}>
        <div className={styles.badge}>
          <span className={styles.badgeDot} />
          Proyecto editorial independiente · CD Castellón
        </div>

        <h1 className={styles.title}>
          <span className={styles.titleMain}>De Sevilla</span>
          <span className={styles.titleSep}> a </span>
          <span className={styles.titleAccent}>Castellón</span>
        </h1>

        <p className={styles.subtitle}>
          Actualidad, historia y mirada albinegra desde la distancia.
        </p>

        <p className={styles.body}>
          Un espacio editorial independiente para seguir al Club Deportivo Castellón, recordar su trayectoria, analizar su presente y compartir la pasión por una identidad que no entiende de kilómetros.
        </p>

        <div className={styles.ctas}>
          <Link href="/actualidad" className="btn btn-primary">
            Leer actualidad
          </Link>
          <Link href="/historia" className="btn btn-outline">
            Explorar la historia
          </Link>
        </div>

        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statNum}>+100</span>
            <span className={styles.statLabel}>Años de historia</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={styles.statNum}>1</span>
            <span className={styles.statLabel}>Club. Toda la pasión.</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={styles.statNum}>∞</span>
            <span className={styles.statLabel}>Kilómetros de corazón</span>
          </div>
        </div>
      </div>

      <div className={styles.scrollIndicator}>
        <span>Descubrir</span>
        <div className={styles.scrollLine} />
      </div>
    </section>
  );
}
