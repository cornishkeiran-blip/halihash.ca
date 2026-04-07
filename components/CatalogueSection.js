'use client';

import { motion } from 'framer-motion';
import ProductCard from './ProductCard';
import styles from './CatalogueSection.module.css';

export default function CatalogueSection({ title, products }) {
  return (
    <section className={styles.section}>
      <motion.h2
        className={styles.title}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        {title}
      </motion.h2>
      <div className="catalogue-grid">
        {products.map((p, i) => (
          <ProductCard key={p.id} id={p.id} tall={p.tall} index={i} name={p.name} category={p.category} thc={p.thc} image={p.image} />
        ))}
      </div>
    </section>
  );
}
