import type { Metadata } from 'next';
import Timeline, { TimelineItem } from '@/components/Timeline';
import SectionTitle from '@/components/SectionTitle';
import Link from 'next/link';
import { chapters } from '@/data/historia';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Historia del CD Castellón | De Sevilla a Castellón',
  description:
    'La historia del Club Deportivo Castellón: fundación, temporadas históricas, ascensos, descensos y la memoria colectiva del fútbol castellonense.',
};

// ... (timelineCompleta remains the same)
const timelineCompleta: TimelineItem[] = [
  {
    year: 'c. 1922',
    title: 'Fundación del CD Castellón',
    description: 'El Club Deportivo Castellón inicia su andadura en el fútbol español. Los datos exactos sobre su fundación están siendo verificados para esta sección.',
    highlight: true,
  },
  {
    year: '1930s',
    title: 'Primeros pasos federados',
    description: 'El club comienza a participar en competiciones oficiales, construyendo una identidad propia en la región valenciana. [Datos en verificación]',
  },
  {
    year: '1940s',
    title: 'Consolidación en categorías nacionales',
    description: 'El Castellón empieza a competir en el panorama nacional, dando los primeros pasos hacia las categorías superiores del fútbol español.',
  },
  {
    year: '1950s–1960s',
    title: 'La era de Castalia',
    description: 'El Estadio Municipal de Castalia se convierte en el corazón del club, acogiendo cada vez a más aficionados y grandes encuentros.',
    highlight: true,
  },
  {
    year: '1977',
    title: 'Primera División',
    description: 'El CD Castellón alcanza la élite del fútbol español y compite en Primera División, viviendo algunas de sus temporadas más recordadas.',
    highlight: true,
  },
  {
    year: '1977–1984',
    title: 'Años en la élite',
    description: 'Temporadas de máximo nivel. El club albinegro se mantiene en Primera División durante varios años, dejando grandes momentos y un recuerdo imborrable. [Período exacto en verificación]',
  },
  {
    year: '1980s–1990s',
    title: 'Oscilaciones entre categorías',
    description: 'Como muchos clubes históricos, el Castellón vivió etapas de ascensos y descensos, manteniéndose siempre como referente del fútbol valenciano.',
  },
  {
    year: '2000s',
    title: 'Dificultades institucionales',
    description: 'El club atraviesa etapas complicadas a nivel deportivo e institucional, pero la afición nunca abandona. [Período en documentación]',
  },
  {
    year: '2010s',
    title: 'Reestructuración y recuperación',
    description: 'Nuevos proyectos y estructuras directivas intentan devolver al Castellón a la primera línea del fútbol español.',
    highlight: true,
  },
  {
    year: 'Actualidad',
    title: 'El camino hacia arriba',
    description: 'El CD Castellón continúa su proyecto deportivo con la mirada puesta en el ascenso y la consolidación. La afición albinegra, más unida que nunca.',
    highlight: true,
  },
];

export default function HistoriaPage() {
  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div className="container">
          <span className="section-label">Memoria albinegra</span>
          <h1 className={styles.title}>Historia del CD Castellón</h1>
          <p className={styles.subtitle}>
            Del nacimiento del club a sus grandes temporadas. Una memoria en construcción, porque la historia del Castellón merece ser contada con rigor y emoción.
          </p>
          <div className={styles.notice}>
            <span>📝</span>
            <p>Esta sección está en construcción. Los datos históricos se irán completando y verificando progresivamente.</p>
          </div>
        </div>
      </div>

      {/* Stats rápidos */}
      <div className={styles.quickStats}>
        <div className="container">
          <div className={styles.statsGrid}>
            {[
              { value: '+100', label: 'Años de historia', note: 'aprox.' },
              { value: '1ª', label: 'División alcanzada', note: 'logro histórico' },
              { value: 'Castalia', label: 'Hogar albinegro', note: 'Castellón de la Plana' },
              { value: '∞', label: 'Pasión de la afición', note: 'siempre presente' },
            ].map((s, i) => (
              <div key={i} className={styles.statItem}>
                <span className={styles.statValue}>{s.value}</span>
                <span className={styles.statLabel}>{s.label}</span>
                <span className={styles.statNote}>{s.note}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Chapters (New section) */}
      <section className={`section`}>
        <div className="container">
          <SectionTitle
            label="Capítulos Históricos"
            title="Momentos que marcaron una época"
            subtitle="Artículos detallados sobre los grandes hitos en la historia del Club Deportivo Castellón."
          />
          <div className={styles.chaptersGrid} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginTop: '3rem' }}>
            {chapters.map(c => (
              <Link href={`/historia/${c.slug}`} key={c.id} style={{ textDecoration: 'none', background: 'var(--color-surface)', borderRadius: '12px', overflow: 'hidden', display: 'flex', flexDirection: 'column', transition: 'transform 0.3s ease' }}>
                <div style={{ height: '200px', width: '100%' }}>
                  <img src={c.image} alt={c.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontSize: '0.85rem', color: 'var(--color-gold)', fontWeight: 'bold', marginBottom: '0.5rem', textTransform: 'uppercase' }}>{c.date}</span>
                  <h3 style={{ fontSize: '1.4rem', marginBottom: '1rem', color: 'var(--color-text)', lineHeight: 1.3 }}>{c.title}</h3>
                  <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem', lineHeight: 1.6, flex: 1 }}>{c.subtitle}</p>
                  <span style={{ marginTop: '1.5rem', color: 'var(--color-background)', background: 'var(--color-text)', alignSelf: 'flex-start', padding: '0.5rem 1rem', borderRadius: '4px', fontSize: '0.9rem', fontWeight: 600 }}>Leer capítulo →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className={`section ${styles.timelineSection}`}>
        <div className="container">
          <div className={styles.timelineGrid}>
            <div>
              <SectionTitle
                label="Línea temporal"
                title="Una historia en construcción"
                subtitle="Los hitos más importantes del CD Castellón a lo largo de su historia. Esta línea temporal se irá completando con datos verificados."
              />
              <p className={styles.timelineNote}>
                Nota editorial: Algunos períodos aparecen con datos aproximados o en proceso de verificación. En un medio independiente, el rigor es prioritario. Actualizaremos esta sección con información contrastada.
              </p>
            </div>
            <div />
          </div>
          <Timeline items={timelineCompleta} />
        </div>
      </section>

      {/* CTA */}
      <section className={styles.ctaSection}>
        <div className="container">
          <div className={styles.ctaCard}>
            <h2>¿Tienes información histórica sobre el CD Castellón?</h2>
            <p>
              Este proyecto editorial se nutre de la memoria colectiva. Si tienes datos, fotografías o testimonios históricos sobre el club, nos encantaría conocerlos.
            </p>
            <Link href="/contacto" className="btn btn-primary">
              Contactar con la redacción
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
