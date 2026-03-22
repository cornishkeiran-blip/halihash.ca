'use client';

import { motion } from 'framer-motion';
import MagneticButton from './MagneticButton';
import styles from './HomeCTA.module.css';

export default function HomeCTA() {
  return (
    <section className={styles.section}>
      <motion.div
        className={styles.content}
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className={styles.line} />
        <MagneticButton href="/catalogue" className={styles.cta}>
          Explore the Collection
        </MagneticButton>
        <div className={styles.line} />
      </motion.div>
    </section>
  );
}
