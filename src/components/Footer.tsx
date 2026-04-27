import Link from 'next/link';
import styles from './Footer.module.css';

const navLinks = [
  { label: 'Inicio', href: '/' },
  { label: 'Actualidad', href: '/actualidad' },
  { label: 'Historia', href: '/historia' },
  { label: 'Castalia', href: '/castalia' },
  { label: 'Archivo Visual', href: '/archivo-visual' },
  { label: 'Desde Sevilla', href: '/desde-sevilla' },
  { label: 'Contacto', href: '/contacto' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.topBar} />
      <div className="container">
        <div className={styles.main}>
          <div className={styles.brand}>
            <Link href="/" className={styles.brandLink}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/LOGO-JOSECA-SIN-FONDO.png"
                alt="Escudo CD Castellón"
                className={styles.logoImg}
              />
              <span className={styles.brandName}>De Sevilla<br />a Castellón</span>
            </Link>
            <p className={styles.tagline}>
              Proyecto editorial independiente dedicado al seguimiento, la historia y la actualidad del Club Deportivo Castellón.
            </p>
            <p className={styles.quote}>
              "Desde Sevilla, siguiendo el latido albinegro de Castellón."
            </p>
          </div>

          <nav className={styles.nav} aria-label="Navegación del pie de página">
            <h3 className={styles.navTitle}>Secciones</h3>
            <ul>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={styles.navLink}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.contact}>
            <h3 className={styles.navTitle}>Contacto</h3>
            <p>¿Quieres colaborar o enviar contenido?</p>
            <Link href="/contacto" className="btn btn-outline" style={{ marginTop: '16px', fontSize: '0.75rem', padding: '10px 20px' }}>
              Escríbenos
            </Link>
            <div className={styles.disclaimer}>
              <span className={styles.disclaimerBadge}>⚠ Medio independiente</span>
              <p>No somos la web oficial del Club Deportivo Castellón.</p>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copy}>
            © {year} De Sevilla a Castellón · <span className={styles.creator}>Creado por Jordan Garcia Rey.</span>
          </p>
          <p className={styles.legal}>
            Proyecto editorial independiente · <a href="mailto:hola@desevillaacastellon.me">hola@desevillaacastellon.me</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
