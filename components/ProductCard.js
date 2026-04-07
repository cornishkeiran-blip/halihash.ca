'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import styles from './ProductCard.module.css';

const productImages = [
  'https://images.unsplash.com/photo-1603909223429-69bb7101f420?w=600&q=80',
  'https://images.unsplash.com/photo-1536819114556-1e10f967fb61?w=600&q=80',
  'https://images.unsplash.com/photo-1503262028195-93c528f03218?w=600&q=80',
  'https://images.unsplash.com/photo-1587754710773-5be0bfac4a42?w=600&q=80',
  'https://images.unsplash.com/photo-1587754710773-5be0bfac4a42?w=600&q=80',
  'https://images.unsplash.com/photo-1603909223429-69bb7101f420?w=600&q=80',
  'https://images.unsplash.com/photo-1536819114556-1e10f967fb61?w=600&q=80',
  'https://images.unsplash.com/photo-1503262028195-93c528f03218?w=600&q=80',
  'https://images.unsplash.com/photo-1603909223429-69bb7101f420?w=600&q=80',
];

export default function ProductCard({ id, tall, index = 0, name, category, thc, image }) {
  const fallbackImg = productImages[(parseInt(id) - 1) % productImages.length];
  const imgSrc = image || (category === 'Accessory' ? null : fallbackImg);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{
        duration: 0.7,
        delay: index * 0.06,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <Link href={`/product/${id}`} className={`${styles.card} ${tall ? styles.tall : ''}`}>
        <div className={styles.image}>
          {imgSrc ? (
            <Image
              src={imgSrc}
              alt={name || 'Product'}
              fill
              className={styles.img}
              unoptimized
            />
          ) : (
            <div className={styles.noImage}>
              <span className={styles.noImageLabel}>Photo Coming Soon</span>
            </div>
          )}
          <div className={styles.overlay}>
            <span className={styles.viewLabel}>View</span>
          </div>
        </div>
        <div className={styles.info}>
          <span className={styles.tag}>{category || 'Flower'}</span>
          <h3 className={styles.name}>{name || 'Product'}</h3>
          <p className={styles.price}>{thc || ''}</p>
        </div>
      </Link>
    </motion.div>
  );
}
