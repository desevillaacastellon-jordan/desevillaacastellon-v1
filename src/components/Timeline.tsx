import styles from './Timeline.module.css';

export interface TimelineItem {
  year: string;
  title: string;
  description: string;
  highlight?: boolean;
}

interface TimelineProps {
  items: TimelineItem[];
}

export default function Timeline({ items }: TimelineProps) {
  return (
    <div className={styles.timeline}>
      {items.map((item, index) => (
        <div
          key={index}
          className={`${styles.item} ${item.highlight ? styles.highlighted : ''}`}
        >
          <div className={styles.connector}>
            <div className={styles.dot} />
            {index < items.length - 1 && <div className={styles.line} />}
          </div>
          <div className={styles.content}>
            <span className={styles.year}>{item.year}</span>
            <h3 className={styles.title}>{item.title}</h3>
            <p className={styles.description}>{item.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
