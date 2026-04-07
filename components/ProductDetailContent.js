'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { flower, concentrates, accessories } from '@/lib/products';

const allProducts = [...flower, ...concentrates, ...accessories];

const productImages = [
  'https://images.unsplash.com/photo-1603909223429-69bb7101f420?w=800&q=80',
  'https://images.unsplash.com/photo-1536819114556-1e10f967fb61?w=800&q=80',
  'https://images.unsplash.com/photo-1503262028195-93c528f03218?w=800&q=80',
  'https://images.unsplash.com/photo-1587754710773-5be0bfac4a42?w=800&q=80',
];

export default function ProductDetailContent({ id }) {
  const product = allProducts.find((p) => p.id === id);
  const imgSrc = productImages[(parseInt(id) - 1) % productImages.length];

  const hasImage = !!product?.image || (product?.category !== 'Accessory');

  return (
    <div className="product-layout">
      <motion.div
        className="product-image-wrap"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        {hasImage ? (
          <Image
            src={product?.image || imgSrc}
            alt={product?.name || 'Product'}
            fill
            style={{ objectFit: 'cover' }}
            unoptimized
          />
        ) : (
          <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-card)' }}>
            <span style={{ fontSize: '0.6rem', fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.25)' }}>Photo Coming Soon</span>
          </div>
        )}
      </motion.div>
      <motion.div
        className="product-info"
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
      >
        <h1>{product?.name || 'Product'}</h1>
        {product?.thc && <p className="product-price">{product.thc}</p>}
        {product?.category && <p className="product-desc" style={{ opacity: 0.6, marginBottom: '1rem' }}>{product.category}</p>}
        <p className="product-desc">{product?.description || ''}</p>
      </motion.div>
    </div>
  );
}
