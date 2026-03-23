'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import GoldenCanvas from './GoldenCanvas';
import MagneticButton from './MagneticButton';
import styles from './Hero.module.css';

const letterVariants = {
  hidden: { y: 120, opacity: 0, rotateX: 40 },
  visible: (i) => ({
    y: 0,
    opacity: 1,
    rotateX: 0,
    transition: {
      delay: 0.6 + i * 0.035,
      duration: 1,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

const fadeUp = {
  hidden: { y: 30, opacity: 0 },
  visible: (delay) => ({
    y: 0,
    opacity: 1,
    transition: { delay, duration: 0.9, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function Hero() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const titleY = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.9]);
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);

  const title = 'HALI HASH';

  return (
    <section className={styles.hero} ref={containerRef}>
      {/* Background image with parallax */}
      <motion.div className={styles.bgWrap} style={{ y: bgY }}>
        <Image
          src="/hero-bg.png"
          alt="Cannabis grow room"
          fill
          priority
          className={styles.bgImage}
        />
      </motion.div>

      {/* Dark overlays for readability */}
      <div className={styles.bgOverlay} />

      {/* Interactive particles on top */}
      <GoldenCanvas />

      <div className={styles.gradientTop} />
      <div className={styles.gradientBottom} />

      <motion.div className={styles.content} style={{ opacity, scale }}>
        <motion.div
          className={styles.line}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.4, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        />

        <motion.h1 className={styles.title} style={{ y: titleY }}>
          {title.split('').map((char, i) => (
            <motion.span
              key={i}
              custom={i}
              initial="hidden"
              animate="visible"
              variants={letterVariants}
              style={{
                display: char === ' ' ? 'inline' : 'inline-block',
                perspective: '600px',
              }}
            >
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          ))}
        </motion.h1>

        <motion.div
          className={styles.line}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.4, delay: 1.2, ease: [0.16, 1, 0.3, 1] }}
        />

        <motion.p
          className={styles.subtitle}
          custom={1.4}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
        >
          Pressed Hash Rosin
        </motion.p>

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

        <motion.div
          className={styles.scrollIndicator}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.8, duration: 1.2 }}
        >
          <motion.div
            className={styles.scrollDot}
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
