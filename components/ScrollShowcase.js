'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';
import MagneticButton from './MagneticButton';
import styles from './ScrollShowcase.module.css';

const features = [
  {
    label: 'Process',
    title: 'Fresh Pressed',
    desc: 'Small-batch hash rosin extracted with precision heat and pressure. No solvents, no shortcuts.',
  },
  {
    label: 'Quality',
    title: 'Full Spectrum',
    desc: 'Preserving the complete terpene profile for an authentic, unmatched experience.',
  },
  {
    label: 'Craft',
    title: 'Hand Selected',
    desc: 'Every strain chosen for its unique characteristics. Curated, never mass-produced.',
  },
];

function FeatureCard({ label, title, desc, index }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'center center'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [80, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [0, 1]);

  return (
    <motion.div ref={ref} className={styles.feature} style={{ y, opacity }}>
      <span className={styles.featureLabel}>{label}</span>
      <h3 className={styles.featureTitle}>{title}</h3>
      <p className={styles.featureDesc}>{desc}</p>
      <div className={styles.featureLine} />
    </motion.div>
  );
}

export default function ScrollShowcase() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const bgOpacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

  return (
    <section className={styles.section} ref={sectionRef}>
      {/* Ambient background glow */}
      <motion.div className={styles.ambientGlow} style={{ opacity: bgOpacity }} />

      <div className={styles.features}>
        {features.map((f, i) => (
          <FeatureCard key={i} index={i} {...f} />
        ))}
      </div>

      {/* Final CTA */}
      <motion.div
        className={styles.ctaWrap}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <MagneticButton href="/catalogue" className={styles.cta}>
          Explore the Collection
        </MagneticButton>
      </motion.div>
    </section>
  );
}
