"use client";

import { motion } from "framer-motion";
import styles from "../styles/problem.module.css";

export default function Problem() {
  return (
    <section className={styles.wrapper}>
      <div className={styles.inner}>
        {/* Texto */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className={styles.text}
        >
          <h2>El problema no es crecer.</h2>
          <h3>El problema es crecer sin sistemas.</h3>

          <p>
            La mayoría de empresas empiezan a vender más, a tener más clientes
            y más operaciones… pero siguen funcionando con herramientas
            improvisadas.
          </p>

          <p className={styles.highlight}>
            Cuando el negocio avanza más rápido que la tecnología,
            aparecen los errores, el desorden y la pérdida de control.
          </p>
        </motion.div>

        {/* Cards */}
        <div className={styles.cards}>
          {[
            {
              title: "Procesos fragmentados",
              text:
                "WhatsApp, Excel y notas sueltas no son sistemas. Son parches que rompen cuando el negocio escala.",
            },
            {
              title: "Oportunidades perdidas",
              text:
                "Leads sin seguimiento, respuestas tardías y clientes que nunca regresan.",
            },
            {
              title: "Decisiones a ciegas",
              text:
                "Sin métricas reales ni visibilidad, crecer se vuelve una apuesta.",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className={styles.card}
            >
              <div className={styles.glow} />
              <h4>{item.title}</h4>
              <p>{item.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
