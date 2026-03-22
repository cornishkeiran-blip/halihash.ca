'use client';

import { useEffect, useRef } from 'react';
import styles from './RosinPress.module.css';

export default function RosinPress() {
  const containerRef = useRef(null);
  const sceneRef = useRef(null);
  const topPlateGroupRef = useRef(null);
  const rosinDripRef = useRef(null);
  const rosinPoolRef = useRef(null);
  const rosinStreamRef = useRef(null);
  const jarRef = useRef(null);
  const jarFillRef = useRef(null);
  const heatGlowRef = useRef(null);
  const droplet1Ref = useRef(null);
  const droplet2Ref = useRef(null);
  const labelRef = useRef(null);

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
            scrub: 1.2,
            pin: sceneRef.current,
          },
        });

        // Phase 1 (0-20%): Press is already closed with paper inside.
        // Top plate pushes down further, compressing more.
        tl.to(topPlateGroupRef.current, {
          y: 18,
          duration: 0.20,
          ease: 'power2.inOut',
        }, 0);

        // Heat glow intensifies as pressure builds
        tl.to(heatGlowRef.current, {
          opacity: 0.9,
          duration: 0.20,
        }, 0);

        // Phase 2 (20-45%): Rosin starts oozing — stream appears
        tl.to(rosinStreamRef.current, {
          scaleY: 1,
          opacity: 1,
          duration: 0.25,
          ease: 'power1.out',
        }, 0.20);

        // Small droplets appear on sides
        tl.to(droplet1Ref.current, {
          opacity: 1,
          y: 15,
          scale: 1,
          duration: 0.15,
        }, 0.28);
        tl.to(droplet2Ref.current, {
          opacity: 1,
          y: 12,
          scale: 1,
          duration: 0.15,
        }, 0.32);

        // Phase 3 (45-65%): Main drip extends down
        tl.to(rosinDripRef.current, {
          scaleY: 1,
          opacity: 1,
          duration: 0.20,
          ease: 'none',
        }, 0.45);

        // Pool forms at bottom of drip
        tl.to(rosinPoolRef.current, {
          opacity: 1,
          scale: 1,
          duration: 0.10,
        }, 0.55);

        // Phase 4 (65-80%): Jar slides in from below
        tl.to(jarRef.current, {
          y: 0,
          opacity: 1,
          duration: 0.15,
          ease: 'power2.out',
        }, 0.65);

        // Phase 5 (80-100%): Rosin fills the jar
        tl.to(rosinPoolRef.current, {
          y: 50,
          opacity: 0,
          scale: 0.5,
          duration: 0.10,
        }, 0.80);
        tl.to(jarFillRef.current, {
          scaleY: 1,
          opacity: 1,
          duration: 0.15,
          ease: 'power1.inOut',
        }, 0.82);

        // Label fades in at end
        tl.to(labelRef.current, {
          opacity: 1,
          y: 0,
          duration: 0.10,
        }, 0.90);

      }, containerRef);
    }

    initAnimation();
    return () => { if (ctx) ctx.revert(); };
  }, []);

  return (
    <div className={styles.container} ref={containerRef}>
      <div className={styles.scene} ref={sceneRef}>
        <div className={styles.svgWrap}>
          <svg viewBox="0 0 500 650" xmlns="http://www.w3.org/2000/svg">
            <defs>
              {/* Golden rosin gradient */}
              <linearGradient id="rosinGold" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#e8b84a" />
                <stop offset="50%" stopColor="#d4a534" />
                <stop offset="100%" stopColor="#b8912a" />
              </linearGradient>
              {/* Heat glow */}
              <radialGradient id="heatGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#ff6b35" stopOpacity="0.6" />
                <stop offset="40%" stopColor="#ff4500" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#ff4500" stopOpacity="0" />
              </radialGradient>
              {/* Plate metallic gradient */}
              <linearGradient id="plateMetal" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2a2a2e" />
                <stop offset="30%" stopColor="#1a1a1e" />
                <stop offset="70%" stopColor="#111114" />
                <stop offset="100%" stopColor="#1d1d20" />
              </linearGradient>
              {/* Fin gradient */}
              <linearGradient id="finMetal" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#222226" />
                <stop offset="50%" stopColor="#333338" />
                <stop offset="100%" stopColor="#222226" />
              </linearGradient>
              {/* Jar glass */}
              <linearGradient id="jarGlass" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#1e1e28" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#14141c" stopOpacity="0.95" />
              </linearGradient>
              {/* Rosin fill gradient */}
              <linearGradient id="rosinFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#e8b84a" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#c49530" stopOpacity="0.95" />
              </linearGradient>
              {/* Drop shadow */}
              <filter id="glow">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <filter id="softGlow">
                <feGaussianBlur stdDeviation="8" />
              </filter>
            </defs>

            {/* === HEAT GLOW between plates === */}
            <ellipse
              ref={heatGlowRef}
              cx="250" cy="225"
              rx="120" ry="30"
              fill="url(#heatGlow)"
              opacity="0.4"
            />

            {/* === TOP PLATE GROUP (moves down) === */}
            <g ref={topPlateGroupRef}>
              {/* Top plate — main body */}
              <rect x="130" y="160" width="240" height="40" rx="3" fill="url(#plateMetal)" />
              {/* Top plate highlight edge */}
              <rect x="130" y="160" width="240" height="2" rx="1" fill="#3a3a40" />

              {/* Left heat sink fins */}
              {[0, 8, 16, 24, 32, 40, 48, 56].map((offset, i) => (
                <rect key={`tl${i}`} x="105" y={155 + offset} width="22" height="5" rx="1" fill="url(#finMetal)" />
              ))}
              {/* Right heat sink fins */}
              {[0, 8, 16, 24, 32, 40, 48, 56].map((offset, i) => (
                <rect key={`tr${i}`} x="373" y={155 + offset} width="22" height="5" rx="1" fill="url(#finMetal)" />
              ))}

              {/* Top plate bottom face (heated surface) */}
              <rect x="135" y="198" width="230" height="6" rx="1" fill="#1a1a1e" />
              <rect x="140" y="200" width="220" height="3" rx="1" fill="#ff6b35" opacity="0.15" />
            </g>

            {/* === PARCHMENT PAPER (folded, between plates) === */}
            <g>
              {/* Bottom parchment layer */}
              <path
                d="M155 225 L155 215 Q155 208 165 208 L335 208 Q345 208 345 215 L345 225"
                fill="#f5e6c8"
                opacity="0.85"
              />
              {/* Top parchment fold */}
              <path
                d="M155 208 L155 218 Q155 225 165 225 L335 225 Q345 225 345 218 L345 208"
                fill="#ede0c0"
                opacity="0.75"
              />
              {/* Parchment fold line */}
              <line x1="160" y1="216" x2="340" y2="216" stroke="#d4c8a8" strokeWidth="0.5" opacity="0.5" />
              {/* Dark hash visible through paper */}
              <ellipse cx="250" cy="216" rx="50" ry="6" fill="#2a3520" opacity="0.4" />
            </g>

            {/* === BOTTOM PLATE === */}
            <rect x="130" y="228" width="240" height="40" rx="3" fill="url(#plateMetal)" />
            {/* Bottom plate top face (heated surface) */}
            <rect x="135" y="228" width="230" height="5" rx="1" fill="#1a1a1e" />
            <rect x="140" y="228" width="220" height="3" rx="1" fill="#ff6b35" opacity="0.12" />
            {/* Bottom plate highlight */}
            <rect x="130" y="266" width="240" height="2" rx="1" fill="#3a3a40" />

            {/* Left heat sink fins — bottom */}
            {[0, 8, 16, 24, 32, 40, 48, 56].map((offset, i) => (
              <rect key={`bl${i}`} x="105" y={223 + offset} width="22" height="5" rx="1" fill="url(#finMetal)" />
            ))}
            {/* Right heat sink fins — bottom */}
            {[0, 8, 16, 24, 32, 40, 48, 56].map((offset, i) => (
              <rect key={`br${i}`} x="373" y={223 + offset} width="22" height="5" rx="1" fill="url(#finMetal)" />
            ))}

            {/* === ROSIN OOZING — side droplets === */}
            <ellipse
              ref={droplet1Ref}
              cx="138" cy="230"
              rx="4" ry="5"
              fill="url(#rosinGold)"
              opacity="0"
              style={{ transform: 'scale(0.3)' }}
              filter="url(#glow)"
            />
            <ellipse
              ref={droplet2Ref}
              cx="362" cy="232"
              rx="3.5" ry="4.5"
              fill="url(#rosinGold)"
              opacity="0"
              style={{ transform: 'scale(0.3)' }}
              filter="url(#glow)"
            />

            {/* === ROSIN STREAM — center drip === */}
            <g
              ref={rosinStreamRef}
              opacity="0"
              style={{ transformOrigin: '250px 270px', transform: 'scaleY(0)' }}
            >
              {/* Main stream */}
              <path
                d="M246 268 Q244 290 245 320 Q246 340 250 355 Q254 340 255 320 Q256 290 254 268 Z"
                fill="url(#rosinGold)"
                filter="url(#glow)"
              />
              {/* Thin side streams */}
              <path
                d="M243 272 Q238 295 240 310"
                stroke="#d4a534"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
                opacity="0.6"
              />
              <path
                d="M257 274 Q262 292 260 308"
                stroke="#d4a534"
                strokeWidth="1.5"
                fill="none"
                strokeLinecap="round"
                opacity="0.5"
              />
            </g>

            {/* === MAIN DRIP extending down === */}
            <g
              ref={rosinDripRef}
              opacity="0"
              style={{ transformOrigin: '250px 355px', transform: 'scaleY(0)' }}
            >
              <path
                d="M248 355 Q246 385 247 420 Q248 445 250 460 Q252 445 253 420 Q254 385 252 355 Z"
                fill="url(#rosinGold)"
                filter="url(#glow)"
              />
              {/* Drip bulge at bottom */}
              <ellipse cx="250" cy="462" rx="8" ry="10" fill="#d4a534" filter="url(#glow)" />
              {/* Highlight on drip */}
              <ellipse cx="248" cy="458" rx="3" ry="5" fill="#f0d060" opacity="0.4" />
            </g>

            {/* === ROSIN POOL === */}
            <ellipse
              ref={rosinPoolRef}
              cx="250" cy="475"
              rx="18" ry="6"
              fill="#d4a534"
              opacity="0"
              style={{ transform: 'scale(0.3)' }}
              filter="url(#glow)"
            />

            {/* === CONCENTRATE JAR === */}
            <g ref={jarRef} opacity="0" style={{ transform: 'translateY(40px)' }}>
              {/* Jar body */}
              <rect x="215" y="490" width="70" height="55" rx="10" fill="url(#jarGlass)" stroke="#333" strokeWidth="1.5" />
              {/* Glass reflection */}
              <rect x="220" y="495" width="10" height="35" rx="4" fill="white" opacity="0.04" />
              {/* Jar lid */}
              <rect x="210" y="480" width="80" height="16" rx="5" fill="#1a1a20" stroke="#333" strokeWidth="1" />
              <rect x="210" y="480" width="80" height="4" rx="2" fill="#2a2a30" opacity="0.6" />
              {/* Lid grip lines */}
              <line x1="230" y1="484" x2="230" y2="493" stroke="#2a2a30" strokeWidth="0.5" />
              <line x1="250" y1="484" x2="250" y2="493" stroke="#2a2a30" strokeWidth="0.5" />
              <line x1="270" y1="484" x2="270" y2="493" stroke="#2a2a30" strokeWidth="0.5" />

              {/* Jar fill (rosin inside — scales up) */}
              <g ref={jarFillRef} opacity="0" style={{ transformOrigin: '250px 545px', transform: 'scaleY(0)' }}>
                <rect x="219" y="515" width="62" height="27" rx="7" fill="url(#rosinFill)" />
                {/* Surface shine */}
                <ellipse cx="250" cy="518" rx="25" ry="4" fill="#f0d060" opacity="0.2" />
                {/* Depth shadow */}
                <rect x="222" y="535" width="56" height="5" rx="3" fill="#a07820" opacity="0.3" />
              </g>
            </g>

            {/* === LABEL at end === */}
            <g ref={labelRef} opacity="0" style={{ transform: 'translateY(10px)' }}>
              <text
                x="250" y="580"
                textAnchor="middle"
                fill="#e0ddd5"
                fontSize="11"
                fontWeight="700"
                letterSpacing="0.2em"
                fontFamily="var(--font-syne), sans-serif"
                textTransform="uppercase"
              >
                FRESH PRESSED
              </text>
              <text
                x="250" y="598"
                textAnchor="middle"
                fill="#888"
                fontSize="9"
                letterSpacing="0.15em"
                fontFamily="var(--font-syne), sans-serif"
              >
                HASH ROSIN
              </text>
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}
