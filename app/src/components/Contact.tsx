"use client";

import { motion } from "framer-motion";
import styles from "../styles/section.module.css";

export default function Contact() {
  return (
    <section className={styles.section}>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className={styles.container}
      >
        <h2>Hablemos</h2>
        <p className={styles.subtitle}>
          Cuéntanos tu idea y veamos cómo convertirla en un sistema real.
        </p>

        <div className={styles.contactBox}>
          <p>
            📍 Latinoamérica <br />
            🌐 Atención remota <br />
            🧠 Enfoque en resultados
          </p>

          <a
            href="https://wa.me/573132333354"
            target="_blank"
            className={styles.cta}
          >
            Contactar por WhatsApp
          </a>

          <p className={styles.email}>
            cdmontoya.dev@gmail.com
          </p>
        </div>
      </motion.div>
    </section>
  );
}
