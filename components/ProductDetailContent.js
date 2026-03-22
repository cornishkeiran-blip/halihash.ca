'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

const productImages = [
  'https://images.unsplash.com/photo-1603909223429-69bb7101f420?w=800&q=80',
  'https://images.unsplash.com/photo-1536819114556-1e10f967fb61?w=800&q=80',
  'https://images.unsplash.com/photo-1503262028195-93c528f03218?w=800&q=80',
  'https://images.unsplash.com/photo-1587754710773-5be0bfac4a42?w=800&q=80',
];

export default function ProductDetailContent({ id }) {
  const imgSrc = productImages[(parseInt(id) - 1) % productImages.length];

  return (
    <div className="product-layout">
      <motion.div
        className="product-image-wrap"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <Image
          src={imgSrc}
          alt="Product"
          fill
          style={{ objectFit: 'cover' }}
          unoptimized
        />
      </motion.div>
      <motion.div
        className="product-info"
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
      >
        <h1>Product Title</h1>
        <p className="product-price">$XX.XX</p>
        <p className="product-desc">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
          ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
          aliquip ex ea commodo consequat. Duis aute irure dolor in
          reprehenderit in voluptate velit esse cillum dolore.
        </p>
      </motion.div>
    </div>
  );
}
