'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from './Header.module.css';

const navLinks = [
  { label: 'Actualidad', href: '/actualidad' },
  { label: 'Historia', href: '/historia' },
  { label: 'Castalia', href: '/castalia' },
  { label: 'Archivo Visual', href: '/archivo-visual' },
  { label: 'Desde Sevilla', href: '/desde-sevilla' },
  { label: 'Contacto', href: '/contacto' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.inner}`}>

        {/* LOGO */}
        <Link href="/" className={styles.logo} onClick={() => setMenuOpen(false)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/LOGO-JOSECA-SIN-FONDO.png"
            alt="Escudo CD Castellón"
            className={styles.logoImg}
          />
          <div className={styles.logoTextWrap}>
            <span className={styles.logoTitle}>De Sevilla</span>
            <span className={styles.logoSub}>a Castellón</span>
          </div>
        </Link>

        {/* NAV escritorio */}
        <nav className={styles.nav} aria-label="Navegación principal">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className={styles.navLink}>
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Hamburguesa */}
        <button
          className={`${styles.menuBtn} ${menuOpen ? styles.menuOpen : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuOpen}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Menú móvil */}
      <div className={`${styles.mobileMenu} ${menuOpen ? styles.mobileMenuOpen : ''}`} aria-hidden={!menuOpen}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/LOGO-JOSECA-SIN-FONDO.png"
          alt="Escudo CD Castellón"
          className={styles.mobileLogoImg}
        />
        <nav>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={styles.mobileNavLink}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <p className={styles.mobileDisclaimer}>
          Proyecto editorial independiente. No somos la web oficial del CD Castellón.
        </p>
      </div>
    </header>
  );
}
