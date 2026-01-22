"use client";

import { motion } from "framer-motion";
import CodeTyping from "./CodeTyping";
import styles from "../styles/hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className={styles.content}
      >
        <h1>Lunaris-Coding</h1>
        <p>Traemos tus metas y aspiraciones a la realidad</p>

        <CodeTyping />

        <a
          href="https://wa.me/573132333354"
          target="_blank"
          className={styles.cta}
        >
          Hablemos
        </a>
      </motion.div>
    </section>
  );
}
