"use client";

import { motion } from "framer-motion";
import styles from "../styles/section.module.css";

export default function Solution() {
  return (
    <section className={styles.section}>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className={styles.container}
      >
        <h2>La solución</h2>
        <p className={styles.subtitle}>
          Sistemas claros, automatizados y listos para escalar.
        </p>

        <div className={styles.grid}>
          <div className={styles.card}>
            <h3>Automatización</h3>
            <p>
              Eliminamos tareas repetitivas y errores humanos
              con flujos automatizados.
            </p>
          </div>

          <div className={styles.card}>
            <h3>Centralización</h3>
            <p>
              Toda la información en un solo lugar,
              accesible y segura.
            </p>
          </div>

          <div className={styles.card}>
            <h3>Escalabilidad</h3>
            <p>
              Sistemas diseñados para crecer contigo,
              no para romperse mañana.
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
