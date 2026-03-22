'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import styles from './ProductCard.module.css';

export default function ProductCard({ id, tall, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{
        duration: 0.6,
        delay: index * 0.08,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <Link href={`/product/${id}`} className={`${styles.card} ${tall ? styles.tall : ''}`}>
        <div className={styles.image}>
          <span className={styles.placeholder}>Product Image</span>
          <div className={styles.overlay}>
            <span className={styles.viewLabel}>View Details</span>
          </div>
        </div>
        <div className={styles.info}>
          <span className={styles.tag}>Category</span>
          <h3 className={styles.name}>Product Title</h3>
          <p className={styles.price}>$XX.XX</p>
        </div>
      </Link>
    </motion.div>
  );
}
