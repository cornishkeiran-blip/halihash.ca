'use client';

import { motion } from 'framer-motion';

export default function ProductDetailContent({ id }) {
  return (
    <div className="product-layout">
      <motion.div
        className="product-image"
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <span>Product Image</span>
      </motion.div>
      <motion.div
        className="product-info"
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
      >
        <h1>Product Title</h1>
        <p className="product-price">$XX.XX</p>
        <p className="product-desc">
          Product description goes here. A detailed paragraph about this
          pressed hash rosin — its strain, process, and tasting notes.
        </p>
      </motion.div>
    </div>
  );
}
