"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import styles from "@/app/src/styles/navbar.module.css";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`${styles.navbar} ${scrolled ? styles.scrolled : ""}`}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          Lunaris<span>.</span>
        </Link>

        <nav className={styles.links}>
          <Link href="/">Inicio</Link>
          <Link href="/nosotros">Nosotros</Link>
          <Link href="/servicios">Servicios</Link>
          <Link href="/contacto" className={styles.cta}>
            Contacto
          </Link>
        </nav>
      </div>
    </header>
  );
}
