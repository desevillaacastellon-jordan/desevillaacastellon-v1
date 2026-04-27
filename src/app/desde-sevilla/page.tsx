import type { Metadata } from 'next';
import Link from 'next/link';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Desde Sevilla | De Sevilla a Castellón',
  description:
    'El proyecto editorial independiente De Sevilla a Castellón: por qué nace, qué busca y cómo sigue al CD Castellón desde la distancia.',
};

export default function DesdeSevilla() {
  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div className="container">
          <span className="section-label">El proyecto</span>
          <h1 className={styles.title}>Desde Sevilla</h1>
          <p className={styles.subtitle}>
            Un proyecto editorial independiente sobre el CD Castellón, creado desde la distancia con la mirada puesta en Castellón.
          </p>
        </div>
      </div>

      <section className={`section`}>
        <div className="container">
          <div className={styles.mainGrid}>
            {/* Texto principal */}
            <article className={styles.article}>
              <h2 className={styles.articleTitle}>¿Qué es De Sevilla a Castellón?</h2>
              <p>
                <strong>De Sevilla a Castellón</strong> es un proyecto editorial independiente dedicado al seguimiento, la historia y la actualidad del Club Deportivo Castellón. Un espacio creado para aficionados que quieren leer sobre su club con una mirada periodística, editorial y honesta.
              </p>
              <p>
                Este proyecto nace desde Sevilla, con la mirada puesta en Castellón. Una forma de seguir el pulso albinegro, compartir actualidad y mantener vivo el vínculo con el club desde cualquier lugar.
              </p>

              <hr className={styles.hr} />

              <h2 className={styles.articleTitle}>¿Por qué nace?</h2>
              <p>
                Porque el CD Castellón merece un espacio editorial propio. Merece que alguien cuente su historia con rigor, que analice su presente con profundidad y que comparta la pasión albinegra con quien no puede estar siempre en Castalia.
              </p>
              <p>
                No somos la web oficial del club. No representamos al CD Castellón ni a ninguna entidad vinculada. Somos un medio independiente para aficionados.
              </p>

              <hr className={styles.hr} />

              <h2 className={styles.articleTitle}>El creador</h2>
              <p>
                De Sevilla a Castellón es un proyecto editorial independiente creado por <strong>Jordan Garcia Rey</strong>, nacido en Castellón de la Plana y actualmente vinculado a Sevilla.
              </p>
              <p>
                La distancia no es un obstáculo para seguir al club. Es, de hecho, lo que impulsa a crear este espacio: la necesidad de mantener ese vínculo desde cualquier lugar.
              </p>

              <hr className={styles.hr} />

              <h2 className={styles.articleTitle}>¿Qué publicamos?</h2>
              <ul className={styles.list}>
                <li>📰 Noticias y actualidad del CD Castellón</li>
                <li>📊 Análisis tácticos y deportivos</li>
                <li>🏟 Historia del club y del estadio Castalia</li>
                <li>💬 Opinión editorial independiente</li>
                <li>🎨 Contenido visual: carteles, composiciones y piezas editoriales</li>
                <li>📖 Artículos especiales sobre la identidad albinegra</li>
              </ul>
            </article>

            {/* Sidebar */}
            <aside className={styles.sidebar}>
              <div className={styles.sideCard}>
                <span className={styles.sideIcon}>📍</span>
                <h3>La distancia</h3>
                <p>Creado desde Sevilla, con la mirada en Castellón.</p>
              </div>

              <div className={styles.sideCard}>
                <span className={styles.sideIcon}>🖊</span>
                <h3>Medio independiente</h3>
                <p>No somos la web oficial del CD Castellón. Somos aficionados que escriben sobre el club.</p>
              </div>

              <div className={styles.quoteCard}>
                <blockquote>
                  "Desde Sevilla, siguiendo el latido albinegro de Castellón."
                </blockquote>
              </div>

              <div className={styles.creatorCard}>
                <span className={styles.creatorAvatar}>JG</span>
                <div>
                  <p className={styles.creatorName}>Jordan Garcia Rey</p>
                  <p className={styles.creatorRole}>Creador del proyecto</p>
                </div>
              </div>

              <Link href="/contacto" className={`btn btn-primary ${styles.sideBtn}`}>
                Colaborar con el proyecto
              </Link>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
