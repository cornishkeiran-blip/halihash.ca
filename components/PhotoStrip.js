'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import styles from './PhotoStrip.module.css';

const photos = [
  {
    src: 'https://images.unsplash.com/photo-1503262028195-93c528f03218?w=800&q=80',
    alt: 'Cannabis plant growing',
  },
  {
    src: 'https://images.unsplash.com/photo-1536819114556-1e10f967fb61?w=800&q=80',
    alt: 'Cannabis bud close up',
  },
  {
    src: 'https://images.unsplash.com/photo-1587754710773-5be0bfac4a42?w=600&q=80',
    alt: 'Cannabis leaf detail',
  },
  {
    src: 'https://images.unsplash.com/photo-1603909223429-69bb7101f420?w=800&q=80',
    alt: 'Cannabis flower',
  },
];

export default function PhotoStrip() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const x = useTransform(scrollYProgress, [0, 1], ['-5%', '-25%']);
  const x2 = useTransform(scrollYProgress, [0, 1], ['-20%', '0%']);

  return (
    <section className={styles.section} ref={containerRef}>
      {/* Row 1 — moves left */}
      <motion.div className={styles.row} style={{ x }}>
        {[...photos, ...photos].map((photo, i) => (
          <div className={styles.photoWrap} key={`r1-${i}`}>
            <Image
              src={photo.src}
              alt={photo.alt}
              width={500}
              height={350}
              className={styles.photo}
              unoptimized
            />
            <div className={styles.photoOverlay} />
          </div>
        ))}
      </motion.div>

      {/* Row 2 — moves right */}
      <motion.div className={styles.row} style={{ x: x2 }}>
        {[...photos.slice(2), ...photos.slice(0, 2), ...photos].map((photo, i) => (
          <div className={styles.photoWrap} key={`r2-${i}`}>
            <Image
              src={photo.src}
              alt={photo.alt}
              width={500}
              height={350}
              className={styles.photo}
              unoptimized
            />
            <div className={styles.photoOverlay} />
          </div>
        ))}
      </motion.div>
    </section>
  );
}
