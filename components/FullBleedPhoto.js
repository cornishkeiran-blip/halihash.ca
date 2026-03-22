'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import styles from './FullBleedPhoto.module.css';

export default function FullBleedPhoto({ src, alt }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['-10%', '10%']);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.3, 1, 1, 0.3]);

  return (
    <section className={styles.section} ref={ref}>
      <motion.div className={styles.imageWrap} style={{ y }}>
        <Image
          src={src}
          alt={alt}
          fill
          className={styles.image}
          unoptimized
        />
      </motion.div>
      <div className={styles.overlay} />
      <motion.div className={styles.grain} style={{ opacity }} />
    </section>
  );
}
