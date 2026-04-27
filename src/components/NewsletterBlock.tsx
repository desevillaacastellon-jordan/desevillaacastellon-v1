'use client';
import { useState } from 'react';
import styles from './NewsletterBlock.module.css';

export default function NewsletterBlock() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
    }
  };

  return (
    <section className={styles.block}>
      <div className="container">
        <div className={styles.inner}>
          <div className={styles.text}>
            <span className="section-label">Comunidad</span>
            <h2 className={styles.title}>Mantente al día</h2>
            <p className={styles.desc}>
              Recibe resúmenes, artículos especiales y nuevas publicaciones sobre el CD Castellón. Sin spam, solo contenido albinegro.
            </p>
          </div>

          <div className={styles.formWrapper}>
            {submitted ? (
              <div className={styles.success}>
                <span className={styles.successIcon}>✓</span>
                <p>¡Gracias! Te avisaremos con novedades.</p>
              </div>
            ) : (
              <form className={styles.form} onSubmit={handleSubmit}>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="tu@email.com"
                  required
                  className={styles.input}
                  id="newsletter-email"
                  aria-label="Tu correo electrónico"
                />
                <button type="submit" className={`btn btn-primary ${styles.submitBtn}`}>
                  Suscribirme
                </button>
              </form>
            )}
            <p className={styles.privacy}>
              Sin spam. Puedes darte de baja cuando quieras.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
