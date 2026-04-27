import type { Metadata } from 'next';
import Link from 'next/link';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Archivo Visual | De Sevilla a Castellón',
  description:
    'Carteles, composiciones visuales, piezas editoriales y recursos gráficos inspirados en la cultura albinegra del CD Castellón.',
};

const categorias = ['Todo', 'Carteles', 'Editorial', 'Identidad', 'IA Generativa'];

const placeholderPiezas = Array.from({ length: 8 }, (_, i) => ({
  id: i + 1,
  title: `Pieza visual ${i + 1}`,
  category: categorias[(i % (categorias.length - 1)) + 1],
  desc: 'Próximamente',
}));

export default function ArchivoVisualPage() {
  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div className="container">
          <span className="section-label">Contenido visual</span>
          <h1 className={styles.title}>Archivo Visual</h1>
          <p className={styles.subtitle}>
            Carteles, composiciones visuales, piezas editoriales y recursos gráficos inspirados en la cultura albinegra. Un espacio en construcción permanente.
          </p>
        </div>
      </div>

      <section className={`section`}>
        <div className="container">
          {/* Info */}
          <div className={styles.infoBar}>
            <div className={styles.infoText}>
              <h2>Identidad visual albinegra</h2>
              <p>
                El archivo visual de De Sevilla a Castellón reúne piezas gráficas creadas con herramientas de inteligencia artificial y diseño editorial. Carteles de partido, composiciones históricas, tributos visuales y recursos para la comunidad albinegra.
              </p>
            </div>
            <div className={styles.infoStats}>
              <div className={styles.infoStat}>
                <span>🤖</span>
                <p>Generadas con IA</p>
              </div>
              <div className={styles.infoStat}>
                <span>🎨</span>
                <p>Diseño editorial</p>
              </div>
              <div className={styles.infoStat}>
                <span>⚡</span>
                <p>Actualización continua</p>
              </div>
            </div>
          </div>

          {/* Grid placeholder */}
          <div className={styles.grid}>
            {placeholderPiezas.map((p) => (
              <div key={p.id} className={styles.item}>
                <div className={styles.itemImage}>
                  <div className="img-placeholder" style={{ aspectRatio: '3/4' }}>
                    <span style={{ fontSize: '2.5rem', opacity: 0.2, zIndex: 1 }}>🖼</span>
                  </div>
                  <div className={styles.itemOverlay}>
                    <span className={styles.itemBadge}>{p.category}</span>
                  </div>
                </div>
                <div className={styles.itemInfo}>
                  <h3>{p.title}</h3>
                  <span className={styles.itemComingSoon}>{p.desc}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Coming soon */}
          <div className={styles.comingSoon}>
            <div className={styles.csIcon}>🚀</div>
            <h3>Archivo en construcción</h3>
            <p>
              Estamos trabajando en las primeras piezas visuales. El archivo se irá completando con carteles, composiciones y contenido generado para la comunidad albinegra.
            </p>
            <Link href="/contacto" className="btn btn-outline">
              Proponer una pieza
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
