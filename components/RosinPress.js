'use client';

import { useEffect, useRef } from 'react';
import styles from './RosinPress.module.css';

export default function RosinPress() {
  const containerRef = useRef(null);
  const sceneRef = useRef(null);
  const topPlateRef = useRef(null);
  const puckRef = useRef(null);
  const rosinLeftRef = useRef(null);
  const rosinRightRef = useRef(null);
  const dropRef = useRef(null);
  const jarFillRef = useRef(null);
  const glowRef = useRef(null);
  const shimmerRef = useRef(null);
  const pressGroupRef = useRef(null);

  useEffect(() => {
    let ctx;

    async function initAnimation() {
      const gsapModule = await import('gsap');
      const scrollModule = await import('gsap/ScrollTrigger');
      const gsap = gsapModule.default;
      const ScrollTrigger = scrollModule.ScrollTrigger;

      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1,
            pin: sceneRef.current,
          },
        });

        // Phase 1: Press fades in (0% – 15%)
        tl.from(pressGroupRef.current, {
          opacity: 0,
          y: -30,
          duration: 0.15,
        });

        // Phase 2: Top plate presses down, puck compresses (15% – 40%)
        tl.to(
          topPlateRef.current,
          { y: 50, duration: 0.25 },
          0.15
        );
        tl.to(
          puckRef.current,
          { scaleY: 0.35, transformOrigin: '50% 100%', duration: 0.25 },
          0.15
        );
        // Heat shimmer appears
        tl.to(
          shimmerRef.current,
          { opacity: 1, duration: 0.1 },
          0.2
        );

        // Phase 3: Rosin oozes out sides (40% – 60%)
        tl.to(
          rosinLeftRef.current,
          { opacity: 1, scaleY: 1, transformOrigin: '50% 0%', duration: 0.2 },
          0.4
        );
        tl.to(
          rosinRightRef.current,
          { opacity: 1, scaleY: 1, transformOrigin: '50% 0%', duration: 0.2 },
          0.4
        );
        // Golden glow appears
        tl.to(
          glowRef.current,
          { opacity: 1, duration: 0.15 },
          0.45
        );

        // Phase 4: Big drop forms below (60% – 75%)
        tl.to(
          dropRef.current,
          { opacity: 1, scale: 1, duration: 0.15 },
          0.6
        );

        // Phase 5: Drop falls into jar (75% – 90%)
        tl.to(
          dropRef.current,
          { y: 70, duration: 0.15 },
          0.75
        );
        // Drop shrinks into jar, fill appears (90% – 100%)
        tl.to(
          dropRef.current,
          { scale: 0.2, opacity: 0, duration: 0.1 },
          0.85
        );
        tl.to(
          jarFillRef.current,
          { opacity: 1, scaleY: 1, transformOrigin: '50% 100%', duration: 0.1 },
          0.85
        );
      }, containerRef);
    }

    initAnimation();

    return () => {
      if (ctx) ctx.revert();
    };
  }, []);

  return (
    <div className={styles.container} ref={containerRef}>
      <div className={styles.scene} ref={sceneRef}>
        <div className={styles.glow} ref={glowRef} />
        <div className={styles.heatShimmer} ref={shimmerRef} />
        <div className={styles.svgWrap}>
          <svg viewBox="0 0 400 500" xmlns="http://www.w3.org/2000/svg">
            {/* Press group — fades in */}
            <g ref={pressGroupRef}>
              {/* Press frame — vertical posts */}
              <rect x="100" y="60" width="12" height="280" rx="3" fill="#3a3a44" />
              <rect x="288" y="60" width="12" height="280" rx="3" fill="#3a3a44" />

              {/* Press frame — top crossbar */}
              <rect x="90" y="50" width="220" height="18" rx="4" fill="#4a4a55" />
              {/* Metallic highlight */}
              <rect x="90" y="50" width="220" height="4" rx="2" fill="#5a5a66" opacity="0.6" />

              {/* Hydraulic rod */}
              <rect x="186" y="68" width="28" height="60" rx="4" fill="#555560" />
              <rect x="192" y="68" width="16" height="60" rx="2" fill="#606070" opacity="0.4" />

              {/* Top plate (moves down) */}
              <g ref={topPlateRef}>
                <rect x="120" y="128" width="160" height="20" rx="3" fill="#5a5a66" />
                {/* Heat glow on top plate */}
                <rect x="125" y="145" width="150" height="3" rx="1" fill="#d4a534" opacity="0.3" />
                <rect x="130" y="143" width="140" height="2" rx="1" fill="#e8b84a" opacity="0.15" />
              </g>

              {/* Bottom plate */}
              <rect x="120" y="208" width="160" height="20" rx="3" fill="#5a5a66" />
              {/* Heat glow on bottom plate */}
              <rect x="125" y="205" width="150" height="3" rx="1" fill="#d4a534" opacity="0.25" />

              {/* Hash puck (compresses) */}
              <g ref={puckRef}>
                <ellipse cx="200" cy="195" rx="55" ry="16" fill="#2a3a20" />
                <ellipse cx="200" cy="192" rx="50" ry="12" fill="#3a4a2e" />
                {/* Puck texture */}
                <ellipse cx="190" cy="191" rx="8" ry="3" fill="#2d3d22" opacity="0.6" />
                <ellipse cx="210" cy="193" rx="6" ry="2.5" fill="#2d3d22" opacity="0.5" />
              </g>

              {/* Rosin streams — left (hidden initially) */}
              <g ref={rosinLeftRef} opacity="0" style={{ transform: 'scaleY(0)' }}>
                <path
                  d="M135 200 Q125 220 120 245 Q118 255 122 258"
                  stroke="#d4a534"
                  strokeWidth="4"
                  fill="none"
                  strokeLinecap="round"
                  opacity="0.9"
                />
                <path
                  d="M140 202 Q132 218 130 235"
                  stroke="#e8b84a"
                  strokeWidth="2"
                  fill="none"
                  strokeLinecap="round"
                  opacity="0.5"
                />
              </g>

              {/* Rosin streams — right (hidden initially) */}
              <g ref={rosinRightRef} opacity="0" style={{ transform: 'scaleY(0)' }}>
                <path
                  d="M265 200 Q275 220 280 245 Q282 255 278 258"
                  stroke="#d4a534"
                  strokeWidth="4"
                  fill="none"
                  strokeLinecap="round"
                  opacity="0.9"
                />
                <path
                  d="M260 202 Q268 218 270 235"
                  stroke="#e8b84a"
                  strokeWidth="2"
                  fill="none"
                  strokeLinecap="round"
                  opacity="0.5"
                />
              </g>

              {/* Big golden drop (hidden initially) */}
              <g ref={dropRef} opacity="0" style={{ transform: 'scale(0)' }}>
                <ellipse cx="200" cy="280" rx="14" ry="16" fill="#d4a534" />
                <ellipse cx="196" cy="275" rx="5" ry="6" fill="#e8c860" opacity="0.5" />
              </g>

              {/* Concentrate jar */}
              <g>
                {/* Jar body (glass) */}
                <rect x="172" y="345" width="56" height="40" rx="6" fill="#1a1a24" stroke="#444" strokeWidth="1.5" />
                {/* Glass shine */}
                <rect x="176" y="348" width="8" height="30" rx="3" fill="white" opacity="0.06" />
                {/* Jar lid */}
                <rect x="168" y="335" width="64" height="14" rx="4" fill="#2a2a35" />
                <rect x="168" y="335" width="64" height="3" rx="1.5" fill="#3a3a45" opacity="0.5" />
                {/* Jar fill (hidden, appears when drop lands) */}
                <g ref={jarFillRef} opacity="0" style={{ transform: 'scaleY(0)' }}>
                  <rect x="175" y="360" width="50" height="22" rx="4" fill="#d4a534" opacity="0.85" />
                  <rect x="178" y="362" width="20" height="10" rx="3" fill="#e8c860" opacity="0.3" />
                </g>
              </g>

              {/* Base plate */}
              <rect x="90" y="390" width="220" height="12" rx="4" fill="#4a4a55" />
              <rect x="90" y="390" width="220" height="3" rx="1.5" fill="#5a5a66" opacity="0.4" />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}
