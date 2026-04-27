'use client';
import { useState } from 'react';
import SectionTitle from '@/components/SectionTitle';
import NewsCard from '@/components/NewsCard';
import { categorias, getNoticiasByCategory } from '@/data/noticias';
import styles from './page.module.css';

export default function ActualidadPage() {
  const [activeCategory, setActiveCategory] = useState('Todas');
  const noticias = getNoticiasByCategory(activeCategory);

  return (
    <div className={styles.page}>
      {/* Page Header */}
      <div className={styles.pageHeader}>
        <div className="container">
          <span className="section-label">Noticias</span>
          <h1 className={styles.title}>Actualidad</h1>
          <p className={styles.subtitle}>
            Seguimiento, crónica y análisis del CD Castellón. Todo lo que ocurre alrededor del club albinegro.
          </p>
        </div>
      </div>

      {/* Filtros */}
      <div className={styles.filters}>
        <div className="container">
          <div className={styles.filterBar}>
            {categorias.map((cat) => (
              <button
                key={cat}
                className={`${styles.filterBtn} ${activeCategory === cat ? styles.active : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Noticias grid */}
      <section className={`section ${styles.grid}`}>
        <div className="container">
          {noticias.length > 0 ? (
            <div className="grid-3">
              {noticias.map((noticia) => (
                <NewsCard key={noticia.id} noticia={noticia} />
              ))}
            </div>
          ) : (
            <div className={styles.empty}>
              <p>No hay publicaciones en esta categoría aún.</p>
              <button
                onClick={() => setActiveCategory('Todas')}
                className="btn btn-outline"
                style={{ marginTop: '20px' }}
              >
                Ver todas
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
