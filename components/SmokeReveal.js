'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import styles from './SmokeReveal.module.css';

const lines = [
  'SOLVENTLESS',
  'PURE FLOWER IN',
  'PURE ROSIN OUT',
];

export default function SmokeReveal() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  return (
    <section className={styles.section} ref={containerRef}>
      {lines.map((line, i) => (
        <RevealLine
          key={i}
          text={line}
          scrollYProgress={scrollYProgress}
          index={i}
          total={lines.length}
        />
      ))}
    </section>
  );
}

function RevealLine({ text, scrollYProgress, index, total }) {
  const start = index / (total + 1);
  const mid = (index + 0.5) / (total + 1);
  const end = (index + 1) / (total + 1);

  // Text fades and scales in
  const opacity = useTransform(scrollYProgress, [start, mid, end], [0, 1, 1]);
  const scale = useTransform(scrollYProgress, [start, mid], [0.85, 1]);
  const blur = useTransform(scrollYProgress, [start, mid], [20, 0]);

  // Smoke layers drift apart
  const smokeLeftX = useTransform(scrollYProgress, [start, end], ['0%', '-120%']);
  const smokeRightX = useTransform(scrollYProgress, [start, end], ['0%', '120%']);
  const smokeOpacity = useTransform(scrollYProgress, [start, mid, end], [0.9, 0.6, 0]);

  return (
    <div className={styles.lineWrap}>
      <motion.h2
        className={styles.text}
        style={{
          opacity,
          scale,
          filter: useTransform(blur, (v) => `blur(${v}px)`),
        }}
      >
        {text}
      </motion.h2>

      {/* Left smoke cloud */}
      <motion.div
        className={`${styles.smoke} ${styles.smokeLeft}`}
        style={{ x: smokeLeftX, opacity: smokeOpacity }}
      />
      {/* Right smoke cloud */}
      <motion.div
        className={`${styles.smoke} ${styles.smokeRight}`}
        style={{ x: smokeRightX, opacity: smokeOpacity }}
      />
    </div>
  );
}
