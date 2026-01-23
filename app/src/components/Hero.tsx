"use client";

import { motion } from "framer-motion";
import CodeTyping from "./CodeTyping";
import AiNode from "./AiNode";
import styles from "../styles/hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      {/* Nodo IA decorativo */}
      <AiNode />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className={styles.content}
      >
        <h1>
          Lunaris<span>.</span>Coding
        </h1>

        <p className={styles.subtitle}>
          Automatizamos procesos y desarrollamos software inteligente
          impulsado por <strong>Inteligencia Artificial</strong>.
        </p>

        <CodeTyping />

        <motion.a
          href="https://wa.me/573132333354"
          target="_blank"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          className={styles.cta}
        >
          Hablemos de tu proyecto
        </motion.a>
      </motion.div>
    </section>
  );
}
