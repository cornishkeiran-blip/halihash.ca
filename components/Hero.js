'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import GoldenCanvas from './GoldenCanvas';
import MagneticButton from './MagneticButton';
import styles from './Hero.module.css';

const letterVariants = {
  hidden: { y: 100, opacity: 0 },
  visible: (i) => ({
    y: 0,
    opacity: 1,
    transition: {
      delay: 0.8 + i * 0.04,
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

const fadeUp = {
  hidden: { y: 30, opacity: 0 },
  visible: (delay) => ({
    y: 0,
    opacity: 1,
    transition: { delay, duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function Hero() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const titleY = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const subtitleY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.6], [1, 0.95]);

  const title = 'HALI HASH';

  return (
    <section className={styles.hero} ref={containerRef}>
      <GoldenCanvas />

      {/* Gradient overlays */}
      <div className={styles.gradientTop} />
      <div className={styles.gradientBottom} />

      <motion.div className={styles.content} style={{ opacity, scale }}>
        {/* Decorative line */}
        <motion.div
          className={styles.line}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        />

        {/* Tagline above title */}
        <motion.p
          className={styles.tagline}
          custom={0.6}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
        >
          Premium Pressed
        </motion.p>

        {/* Main title — letter by letter */}
        <motion.h1 className={styles.title} style={{ y: titleY }}>
          {title.split('').map((char, i) => (
            <motion.span
              key={i}
              custom={i}
              initial="hidden"
              animate="visible"
              variants={letterVariants}
              style={{ display: char === ' ' ? 'inline' : 'inline-block' }}
            >
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          ))}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className={styles.subtitle}
          style={{ y: subtitleY }}
          custom={1.4}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
        >
          Hash Rosin &mdash; Curated for Connoisseurs
        </motion.p>

        {/* Decorative line */}
        <motion.div
          className={styles.line}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.2, delay: 1.6, ease: [0.16, 1, 0.3, 1] }}
        />

        {/* CTA */}
        <motion.div
          custom={1.8}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
        >
          <MagneticButton href="/catalogue" className={styles.cta}>
            View Catalogue
          </MagneticButton>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className={styles.scrollIndicator}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5, duration: 1 }}
        >
          <motion.div
            className={styles.scrollDot}
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
