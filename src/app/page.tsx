import type { Metadata } from 'next';
import Hero from '@/components/Hero';
import SectionTitle from '@/components/SectionTitle';
import NewsCard from '@/components/NewsCard';
import Timeline from '@/components/Timeline';
import NewsletterBlock from '@/components/NewsletterBlock';
import Link from 'next/link';
import { getLatestNoticias } from '@/data/noticias';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'De Sevilla a Castellón | Actualidad e historia del CD Castellón',
  description:
    'Proyecto editorial independiente sobre el Club Deportivo Castellón: actualidad, historia, análisis, Castalia y mirada albinegra desde Sevilla.',
};

const timelineItems = [
  {
    year: 'c. 1922',
    title: 'Fundación del club',
    description: 'El CD Castellón da sus primeros pasos en el fútbol español. Sus comienzos forjan la identidad albinegra que perdura hasta hoy.',
    highlight: true,
  },
  {
    year: '1940s–1950s',
    title: 'Primeras grandes etapas',
    description: 'El club comienza a consolidarse en el fútbol nacional y construye su base de aficionados en la provincia de Castellón.',
  },
  {
    year: 'Años 60–70',
    title: 'Castalia como símbolo',
    description: 'El estadio de Castalia se convierte en el corazón del club, testigo de grandes encuentros y punto de encuentro de la afición albinegra.',
    highlight: true,
  },
  {
    year: '1977–1984',
    title: 'Temporadas en Primera División',
    description: 'Uno de los períodos más recordados. El CD Castellón competía en la élite del fútbol español, dejando momentos históricos.',
  },
  {
    year: 'Presente',
    title: 'Regreso y renovación',
    description: 'El club continúa su camino con renovadas ambiciones. La afición, siempre presente, sostiene el sueño albinegro.',
    highlight: true,
  },
];

export default function HomePage() {
  const noticias = getLatestNoticias(6);

  return (
    <>
      <Hero />

      {/* === ÚLTIMAS NOTICIAS === */}
      <section className={`section ${styles.noticiasSection}`}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <SectionTitle
              label="Últimas noticias"
              title="Actualidad albinegra"
              subtitle="Seguimiento, análisis y crónica del CD Castellón desde una perspectiva editorial independiente."
            />
            <Link href="/actualidad" className="btn btn-ghost">
              Ver todas las noticias →
            </Link>
          </div>

          <div className="grid-3">
            {noticias.map((noticia) => (
              <NewsCard key={noticia.id} noticia={noticia} />
            ))}
          </div>
        </div>
      </section>

      {/* === HISTORIA === */}
      <section className={`section ${styles.historiaSection}`}>
        <div className="container">
          <div className={styles.historiaGrid}>
            <div className={styles.historiaText}>
              <SectionTitle
                label="Historia albinegra"
                title="Más de un siglo de historia"
                subtitle="Del nacimiento del club a sus grandes temporadas, De Sevilla a Castellón recoge la memoria deportiva, social y emocional del CD Castellón."
              />
              <p className={styles.historiaBody}>
                Cada partido jugado, cada ascenso logrado, cada momento de dificultad superado forma parte de un legado que trasciende el resultado. El CD Castellón es historia viva de una ciudad y una provincia.
              </p>
              <Link href="/historia" className="btn btn-primary" style={{ marginTop: '28px' }}>
                Explorar la historia completa
              </Link>
            </div>
            <div className={styles.timelineWrapper}>
              <Timeline items={timelineItems} />
            </div>
          </div>
        </div>
      </section>

      {/* === CASTALIA === */}
      <section className={`section ${styles.castaliaSection}`}>
        <div className="container">
          <div className={styles.castaliaCard}>
            <div className={styles.castaliaContent}>
              <span className="section-label">El estadio</span>
              <h2 className={styles.castaliaTitle}>Castalia</h2>
              <p className={styles.castaliaDesc}>
                Castalia no es solo un estadio. Es punto de encuentro, memoria colectiva y una forma de entender el fútbol desde Castellón.
              </p>
              <p className={styles.castaliaSubDesc}>
                Un recinto que ha visto pasar generaciones de aficionados, que guarda entre sus gradas las celebraciones más grandes y los momentos más duros.
              </p>
              <Link href="/castalia" className="btn btn-primary">
                Conocer Castalia
              </Link>
            </div>
            <div className={styles.castaliaVisual}>
              <div className={styles.castaliaNumber}>🏟</div>
              <div className={styles.castaliaTag}>Estadio Municipal de Castalia</div>
              <div className={styles.castaliaTag}>Castellón de la Plana</div>
            </div>
          </div>
        </div>
      </section>

      {/* === DESDE SEVILLA === */}
      <section className={`section ${styles.desde}`}>
        <div className="container">
          <div className={styles.desdeInner}>
            <div className={styles.desdeQuote}>
              <span className={styles.desdeQuoteChar}>"</span>
              <blockquote>
                Desde Sevilla, siguiendo el latido albinegro de Castellón.
              </blockquote>
            </div>
            <div className={styles.desdeText}>
              <SectionTitle
                label="El proyecto"
                title="Desde Sevilla"
              />
              <p>
                Este proyecto nace desde Sevilla, con la mirada puesta en Castellón. Una forma de seguir el pulso albinegro, compartir actualidad y mantener vivo el vínculo con el club desde cualquier lugar.
              </p>
              <p style={{ marginTop: '16px', color: 'rgba(245,241,232,0.45)', fontSize: '0.875rem' }}>
                Un medio independiente para quienes viven lejos pero llevan el espíritu albinegro siempre presente.
              </p>
              <Link href="/desde-sevilla" className="btn btn-outline" style={{ marginTop: '28px' }}>
                Conocer el proyecto
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* === ARCHIVO VISUAL === */}
      <section className={`section ${styles.archivo}`}>
        <div className="container">
          <SectionTitle
            label="Archivo visual"
            title="Imágenes, carteles y piezas editoriales"
            subtitle="Carteles, composiciones visuales, piezas editoriales y recursos gráficos inspirados en la cultura albinegra."
            centered
          />
          <div className={styles.archivoGrid}>
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className={styles.archivoItem}>
                <div className="img-placeholder" style={{ aspectRatio: '4/5' }}>
                  <span className={styles.archivoIcon}>🖼</span>
                </div>
                <p className={styles.archivoLabel}>Pieza visual {i} · Próximamente</p>
              </div>
            ))}
          </div>
          <div className={styles.archivoCta}>
            <Link href="/archivo-visual" className="btn btn-outline">
              Ver archivo completo
            </Link>
          </div>
        </div>
      </section>

      {/* === NEWSLETTER === */}
      <NewsletterBlock />
    </>
  );
}
