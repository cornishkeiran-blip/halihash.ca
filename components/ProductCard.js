import Link from 'next/link';
import styles from './ProductCard.module.css';

export default function ProductCard({ id, tall }) {
  return (
    <Link href={`/product/${id}`} className={`${styles.card} ${tall ? styles.tall : ''}`}>
      <div className={styles.image}>
        <span>Product Image</span>
      </div>
      <div className={styles.info}>
        <span className={styles.tag}>Category</span>
        <h3>Product Title</h3>
        <p className={styles.price}>$XX.XX</p>
      </div>
    </Link>
  );
}
