'use client';

import { motion } from 'framer-motion';

export default function CatalogueHeader() {
  return (
    <div className="catalogue-header">
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        Catalogue
      </motion.h1>
    </div>
  );
}
