'use client';
import { useState } from 'react';
import styles from './page.module.css';

export default function ContactoPage() {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    asunto: '',
    mensaje: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div className="container">
          <span className="section-label">Contacto y colaboración</span>
          <h1 className={styles.title}>Contacto</h1>
          <p className={styles.subtitle}>
            ¿Tienes una propuesta, quieres colaborar o tienes información sobre el CD Castellón? Escríbenos.
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className={styles.grid}>
            {/* Formulario */}
            <div className={styles.formContainer}>
              {submitted ? (
                <div className={styles.success}>
                  <span className={styles.successIcon}>✓</span>
                  <h3>¡Mensaje recibido!</h3>
                  <p>Gracias por escribirnos. Responderemos a la mayor brevedad posible.</p>
                </div>
              ) : (
                <form className={styles.form} onSubmit={handleSubmit}>
                  <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                      <label className={styles.label} htmlFor="nombre">Nombre *</label>
                      <input
                        id="nombre"
                        name="nombre"
                        type="text"
                        className={styles.input}
                        value={formData.nombre}
                        onChange={handleChange}
                        placeholder="Tu nombre"
                        required
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label className={styles.label} htmlFor="email">Email *</label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        className={styles.input}
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="tu@email.com"
                        required
                      />
                    </div>
                  </div>

                  <div className={styles.formGroup}>
                    <label className={styles.label} htmlFor="asunto">Asunto *</label>
                    <select
                      id="asunto"
                      name="asunto"
                      className={`${styles.input} ${styles.select}`}
                      value={formData.asunto}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Selecciona un asunto</option>
                      <option value="colaboracion">Colaboración editorial</option>
                      <option value="informacion">Información histórica</option>
                      <option value="contenido">Propuesta de contenido</option>
                      <option value="otro">Otro</option>
                    </select>
                  </div>

                  <div className={styles.formGroup}>
                    <label className={styles.label} htmlFor="mensaje">Mensaje *</label>
                    <textarea
                      id="mensaje"
                      name="mensaje"
                      className={`${styles.input} ${styles.textarea}`}
                      value={formData.mensaje}
                      onChange={handleChange}
                      placeholder="Escribe tu mensaje aquí..."
                      rows={6}
                      required
                    />
                  </div>

                  <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                    Enviar mensaje
                  </button>
                </form>
              )}
            </div>

            {/* Info lateral */}
            <aside className={styles.info}>
              <div className={styles.infoCard}>
                <span className={styles.infoIcon}>📧</span>
                <h3>Email</h3>
                <p>
                  <a href="mailto:hola@desevillaacastellon.me">hola@desevillaacastellon.me</a>
                </p>
              </div>

              <div className={styles.infoCard}>
                <span className={styles.infoIcon}>✍️</span>
                <h3>Colaborar</h3>
                <p>¿Quieres escribir un artículo, compartir una historia o proponer contenido sobre el CD Castellón?</p>
              </div>

              <div className={styles.infoCard}>
                <span className={styles.infoIcon}>📖</span>
                <h3>Información histórica</h3>
                <p>¿Tienes datos, fotografías o testimonios sobre la historia del club? Nos encantaría conocerlos.</p>
              </div>

              <div className={styles.disclaimer}>
                <p><strong>Aviso importante:</strong> De Sevilla a Castellón es un proyecto editorial independiente. No somos la web oficial del Club Deportivo Castellón y no tenemos relación institucional con el club.</p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
