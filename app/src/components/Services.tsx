"use client";

import { motion } from "framer-motion";
import styles from "../styles/section.module.css";

export default function Services() {
  return (
    <section className={styles.sectionAlt}>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className={styles.container}
      >
        <h2>Servicios</h2>
        <p className={styles.subtitle}>
          Soluciones digitales adaptadas a tu negocio.
        </p>

        <div className={styles.grid}>
          <div className={styles.card}>
            <h3>Landing Pages</h3>
            <p>
              Páginas profesionales enfocadas en conversión,
              velocidad y presencia digital.
            </p>
          </div>

          <div className={styles.card}>
            <h3>Automatización</h3>
            <p>
              Flujos inteligentes para leads,
              clientes y procesos internos.
            </p>
          </div>

          <div className={styles.card}>
            <h3>Sistemas a Medida</h3>
            <p>
              Software fullstack diseñado específicamente
              para tu operación.
            </p>
          </div>

          <div className={styles.card}>
            <h3>SaaS Propio</h3>
            <p>
              Producto en desarrollo enfocado en
              automatización y gestión empresarial.
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
