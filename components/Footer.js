import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <span className={styles.brand}>Hali Hash &mdash; 2026 &copy;</span>
      <div className={styles.links}>
        <a href="https://www.instagram.com/kc.puffco" target="_blank" rel="noopener noreferrer">Instagram</a>
      </div>
    </footer>
  );
}
