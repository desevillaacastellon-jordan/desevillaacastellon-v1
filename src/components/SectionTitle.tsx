import styles from './SectionTitle.module.css';

interface SectionTitleProps {
  label?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
}

export default function SectionTitle({
  label,
  title,
  subtitle,
  centered = false,
  light = false,
}: SectionTitleProps) {
  return (
    <div className={`${styles.wrapper} ${centered ? styles.centered : ''} ${light ? styles.light : ''}`}>
      {label && <span className="section-label">{label}</span>}
      <h2 className={styles.title}>{title}</h2>
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
      <div className={`gold-line ${centered ? styles.centeredLine : ''}`} />
    </div>
  );
}
