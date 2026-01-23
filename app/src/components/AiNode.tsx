"use client";

import { motion } from "framer-motion";
import styles from "@/app/src/styles/ai-node.module.css";

export default function AiNode() {
  return (
    <div className={styles.wrapper}>
      <motion.div
        className={styles.core}
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 4, repeat: Infinity }}
      />

      {[...Array(6)].map((_, i) => (
        <motion.span
          key={i}
          className={styles.connection}
          style={{ transform: `rotate(${i * 60}deg)` }}
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{
            duration: 3,
            delay: i * 0.4,
            repeat: Infinity,
          }}
        />
      ))}
    </div>
  );
}
