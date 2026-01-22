"use client";

import { motion } from "framer-motion";
import styles from "../styles/section.module.css";

export default function Problem() {
  return (
    <section className={styles.sectionAlt}>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className={styles.container}
      >
        <h2>El problema</h2>
        <p className={styles.subtitle}>
          Muchos negocios crecen… pero sus sistemas no.
        </p>

        <div className={styles.grid}>
          <div className={styles.card}>
            <h3>Procesos manuales</h3>
            <p>
              WhatsApp, Excel y notas sueltas generan errores,
              retrasos y pérdida de información.
            </p>
          </div>

          <div className={styles.card}>
            <h3>Pérdida de clientes</h3>
            <p>
              Leads sin seguimiento, respuestas tardías
              y oportunidades que nunca vuelven.
            </p>
          </div>

          <div className={styles.card}>
            <h3>Falta de control</h3>
            <p>
              No hay métricas claras, no hay visibilidad
              y las decisiones se toman a ciegas.
            </p>
          </div>
        </div>

        <p className={styles.conclusion}>
          El resultado: <strong>tiempo perdido, dinero que no regresa
          y negocios que se estancan</strong>.
        </p>
      </motion.div>
    </section>
  );
}
