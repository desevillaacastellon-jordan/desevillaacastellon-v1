'use client';
import Link from 'next/link';
import { Noticia } from '@/data/noticias';
import styles from './NewsCard.module.css';

interface NewsCardProps {
  noticia: Noticia;
  featured?: boolean;
}

function getCategoryClass(category: string): string {
  const map: Record<string, string> = {
    'Actualidad': 'badge-actualidad',
    'Partido': 'badge-partido',
    'Análisis': 'badge-análisis',
    'Opinión': 'badge-opinión',
    'Historia': 'badge-historia',
    'Cantera': 'badge-cantera',
  };
  return map[category] || 'badge-actualidad';
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString('es-ES', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export default function NewsCard({ noticia, featured = false }: NewsCardProps) {
  return (
    <article className={`news-card ${featured ? styles.featured : ''}`}>
      <div className="news-card-image">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img 
          src={noticia.image || '/images/placeholder-ia.png'} 
          alt={noticia.title} 
          className={styles.coverImage} 
          style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
          referrerPolicy="no-referrer"
          onError={(e) => { e.currentTarget.src = '/images/placeholder-ia.png'; }}
        />
        <div className={styles.overlay} />
      </div>

      <div className="news-card-body">
        <div className="news-card-meta">
          <span className={`badge ${getCategoryClass(noticia.category)}`}>
            {noticia.category}
          </span>
          <time dateTime={noticia.date} className={styles.date}>
            {formatDate(noticia.date)}
          </time>
        </div>

        <h2 className="news-card-title">{noticia.title}</h2>
        <p className="news-card-excerpt">{noticia.excerpt}</p>

        <div className="news-card-footer">
          <span className={styles.author}>{noticia.author}</span>
          <a 
            href={noticia.sourceUrl || `/actualidad/${noticia.slug}`} 
            className="btn btn-ghost"
            target={noticia.sourceUrl ? "_blank" : undefined}
            rel={noticia.sourceUrl ? "noopener noreferrer" : undefined}
          >
            Leer más →
          </a>
        </div>
      </div>
    </article>
  );
}
