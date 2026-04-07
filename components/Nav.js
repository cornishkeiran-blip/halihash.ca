'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from './Nav.module.css';

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
        <Link href="/" className={styles.logo}>
          Hali Hash
        </Link>
        <nav className={styles.nav}>
          <ul>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/catalogue">Catalogue</Link></li>
            <li><Link href="/gallery">Gallery</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </nav>
        <button
          className={styles.menuBtn}
          onClick={() => setMenuOpen(true)}
        >
          Menu
        </button>
      </header>

      <div className={`${styles.mobileMenu} ${menuOpen ? styles.open : ''}`}>
        <button
          className={styles.mobileClose}
          onClick={() => setMenuOpen(false)}
        >
          Close
        </button>
        <Link href="/" onClick={() => setMenuOpen(false)}>Home</Link>
        <Link href="/catalogue" onClick={() => setMenuOpen(false)}>Catalogue</Link>
        <Link href="/gallery" onClick={() => setMenuOpen(false)}>Gallery</Link>
        <Link href="/contact" onClick={() => setMenuOpen(false)}>Contact</Link>
      </div>
    </>
  );
}
