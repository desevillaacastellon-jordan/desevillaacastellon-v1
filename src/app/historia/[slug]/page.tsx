import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { getChapterBySlug, chapters } from '@/data/historia';
import styles from './page.module.css';
import type { Metadata } from 'next';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const chapter = getChapterBySlug(resolvedParams.slug);
  
  if (!chapter) {
    return { title: 'Capítulo no encontrado | De Sevilla a Castellón' };
  }

  return {
    title: `${chapter.title} | Historia del CD Castellón`,
    description: chapter.subtitle,
  };
}

export default async function HistoriaChapterPage({ params }: PageProps) {
  const resolvedParams = await params;
  const chapter = getChapterBySlug(resolvedParams.slug);

  if (!chapter) {
    notFound();
  }

  return (
    <div className={styles.page}>
      {/* Hero */}
      <div className={styles.hero}>
        <div className={styles.heroImageWrap}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img 
            src={chapter.image} 
            alt={chapter.title} 
            className={styles.heroImage} 
          />
          <div className={styles.overlay} />
        </div>
        
        <div className={`container ${styles.heroContent}`}>
          <div className={styles.badge}>
            Capítulo Histórico — {chapter.date}
          </div>
          <h1 className={styles.title}>{chapter.title}</h1>
          <p className={styles.subtitle}>{chapter.subtitle}</p>
        </div>
      </div>

      {/* Content */}
      <div className={`container ${styles.contentWrapper}`}>
        <article className={styles.article}>
          <div className={styles.quoteBlock}>
            <blockquote>
              "{chapter.quote}"
            </blockquote>
          </div>
          
          <div className={styles.textContent}>
            {chapter.content.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className={styles.backLink}>
            <Link href="/historia" className="btn btn-outline">
              ← Volver al Timeline de Historia
            </Link>
          </div>
        </article>

        {/* Sidebar */}
        <aside className={styles.sidebar}>
          <h3 className={styles.sidebarTitle}>Otros capítulos</h3>
          <div className={styles.chapterList}>
            {chapters.filter(c => c.slug !== chapter.slug).map(c => (
              <Link key={c.id} href={`/historia/${c.slug}`} className={styles.chapterCard}>
                <div className={styles.chapterCardImgWrap}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={c.image} alt={c.title} className={styles.chapterCardImg} />
                </div>
                <div className={styles.chapterCardInfo}>
                  <span className={styles.chapterCardDate}>{c.date}</span>
                  <h4>{c.title}</h4>
                </div>
              </Link>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
