import type { Metadata } from 'next';
import Link from 'next/link';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Castalia | De Sevilla a Castellón',
  description:
    'Castalia, el estadio del CD Castellón. Historia, ambiente, afición y la memoria colectiva del fútbol castellonense.',
};

const momentos = [
  {
    icon: '🏟',
    title: 'El estadio',
    desc: 'El Estadio Municipal de Castalia, en Castellón de la Plana, es el hogar del CD Castellón desde hace décadas. Su nombre, su arquitectura y su ambiente lo convierten en un referente del fútbol español.',
  },
  {
    icon: '👥',
    title: 'La afición',
    desc: 'Los aficionados albinegros son el alma de Castalia. Generaciones de familias castellonenses han llenado sus gradas, creando una identidad única en el fútbol español.',
  },
  {
    icon: '📍',
    title: 'La identidad',
    desc: 'Castalia no es solo un estadio. Es un lugar donde la comunidad se reúne, donde la historia se escribe y donde el espíritu albinegro se mantiene vivo partido a partido.',
  },
  {
    icon: '⚽',
    title: 'Los partidos',
    desc: 'Grandes encuentros, noches históricas y momentos de pura emoción. Castalia ha sido escenario de algunos de los partidos más recordados del Castellón.',
  },
];

export default function CastaliaPage() {
  return (
    <div className={styles.page}>
      {/* Hero */}
      <div className={styles.hero}>
        <div className={styles.heroBg} />
        <div className={`container ${styles.heroContent}`}>
          <span className="section-label">El estadio albinegro</span>
          <h1 className={styles.heroTitle}>
            <span>Castalia</span>
          </h1>
          <p className={styles.heroSubtitle}>
            No es solo un estadio. Es punto de encuentro, memoria colectiva y una forma de entender el fútbol desde Castellón.
          </p>
        </div>
      </div>

      {/* Cita */}
      <section className={styles.quoteSection}>
        <div className="container">
          <blockquote className={styles.mainQuote}>
            "Castalia ha visto pasar generaciones de aficionados albinegros. Cada rincón de sus gradas guarda la historia del fútbol castellonense."
          </blockquote>
          <p className={styles.quoteSource}>— De Sevilla a Castellón, proyecto editorial independiente</p>
        </div>
      </section>

      {/* Momentos */}
      <section className={`section ${styles.momentos}`}>
        <div className="container">
          <div className={styles.momentosHeader}>
            <span className="section-label">El estadio y su gente</span>
            <h2 className={styles.sectionTitle}>Castalia en cuatro dimensiones</h2>
          </div>
          <div className={styles.momentosGrid}>
            {momentos.map((m, i) => (
              <div key={i} className={styles.momentoCard}>
                <span className={styles.momentoIcon}>{m.icon}</span>
                <h3 className={styles.momentoTitle}>{m.title}</h3>
                <p className={styles.momentoDesc}>{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visual destacado */}
      <section className={styles.visual}>
        <div className="container">
          <div className={styles.visualCard}>
            <div className={styles.visualContent}>
              <h2 className={styles.visualTitle}>El latido albinegro</h2>
              <p>
                Cada partido en Castalia es más que un evento deportivo. Es un ritual. La afición que llena las gradas, el himno que resuena, los colores blancos y negros ondeando...
              </p>
              <p>
                Desde Sevilla, imaginamos ese ambiente con nostalgia y orgullo. Porque Castalia representa todo lo que amamos del fútbol: comunidad, historia y pasión sin filtros.
              </p>
              <div className={styles.visualStats}>
                <div>
                  <span className={styles.vsNum}>N/D</span>
                  <span className={styles.vsLabel}>Aforo exacto</span>
                </div>
                <div>
                  <span className={styles.vsNum}>Décadas</span>
                  <span className={styles.vsLabel}>de historia</span>
                </div>
                <div>
                  <span className={styles.vsNum}>1</span>
                  <span className={styles.vsLabel}>Hogar albinegro</span>
                </div>
              </div>
            </div>
            <div className={styles.visualGraphic}>
              <div className={styles.stadiumEmoji}>🏟️</div>
              <div className={styles.visualTag}>Estadio Municipal de Castalia</div>
              <div className={styles.visualTag}>Castellón de la Plana, España</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.cta}>
        <div className="container">
          <div className={styles.ctaInner}>
            <h2>¿Viviste grandes momentos en Castalia?</h2>
            <p>Comparte tu historia con la comunidad de De Sevilla a Castellón.</p>
            <Link href="/contacto" className="btn btn-primary">Contactar</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
