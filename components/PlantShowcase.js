'use client';

import { useRef, useEffect, useState, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useGLTF, Environment } from '@react-three/drei';
import * as THREE from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './PlantShowcase.module.css';

gsap.registerPlugin(ScrollTrigger);

const sections = [
  {
    label: 'THE PLANT',
    heading: 'Sativa Grown Right',
    body: 'Hand-selected sativa strains cultivated with care. Every plant is grown to its full potential before harvest.',
  },
  {
    label: 'THE PROCESS',
    heading: 'Pressed to Perfection',
    body: 'Our solventless rosin is extracted using only heat and pressure — no chemicals, no shortcuts. Pure flower in, pure rosin out.',
  },
  {
    label: 'THE PRODUCT',
    heading: 'Full Spectrum Flavour',
    body: 'Rich terpene profiles preserved through low-temp pressing. Every dab is a full expression of the original plant.',
  },
];

function PlantModel({ rotationRef }) {
  const { scene } = useGLTF('/sativa-plant.glb');
  const groupRef = useRef();

  useEffect(() => {
    const loader = new THREE.TextureLoader();

    const loadTex = (path, isSRGB) => {
      const tex = loader.load(path);
      tex.flipY = false;
      tex.colorSpace = isSRGB ? THREE.SRGBColorSpace : THREE.LinearSRGBColorSpace;
      return tex;
    };

    const plantColor = loadTex('/textures/sativa_plant_color.png', true);
    const plantNormal = loadTex('/textures/sativa_plant_normal.png', false);
    const plantRoughness = loadTex('/textures/sativa_plant_roughness.png', false);
    const bucketColor = loadTex('/textures/bucket_color.png', true);
    const bucketNormal = loadTex('/textures/bucket_normal.png', false);
    const bucketRoughness = loadTex('/textures/bucket_roughness.png', false);

    scene.traverse((child) => {
      if (!child.isMesh) return;

      // Walk up to find which node group this mesh belongs to
      let node = child;
      let isPlant = false;
      let isBucket = false;
      while (node) {
        if (node.name === 'sativa_plant') isPlant = true;
        if (node.name === 'bucket') isBucket = true;
        node = node.parent;
      }

      if (isPlant) {
        child.material = new THREE.MeshStandardMaterial({
          map: plantColor,
          normalMap: plantNormal,
          roughnessMap: plantRoughness,
          roughness: 1.0,
          metalness: 0.0,
          envMapIntensity: 0.2,
          side: THREE.DoubleSide,
        });
      } else if (isBucket) {
        child.material = new THREE.MeshStandardMaterial({
          map: bucketColor,
          normalMap: bucketNormal,
          roughnessMap: bucketRoughness,
          roughness: 0.9,
          metalness: 0.0,
          envMapIntensity: 0.2,
        });
      }
    });
  }, [scene]);

  useFrame(() => {
    if (groupRef.current && rotationRef.current !== undefined) {
      groupRef.current.rotation.y = rotationRef.current;
    }
  });

  return (
    <group ref={groupRef} dispose={null}>
      <primitive object={scene} scale={4.5} position={[-0.5, -5, 0]} />
    </group>
  );
}

function SceneSetup() {
  const { camera } = useThree();

  useEffect(() => {
    camera.position.set(-0.5, 1.5, 8);
    camera.lookAt(-0.5, 0.5, 0);
  }, [camera]);

  return null;
}

export default function PlantShowcase() {
  const containerRef = useRef(null);
  const rotationRef = useRef(0);
  const infoRefs = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1,
        onUpdate: (self) => {
          const progress = self.progress;
          // Full rotation over the scroll
          rotationRef.current = progress * Math.PI * 2;

          // Determine active section
          const idx = Math.min(
            Math.floor(progress * sections.length),
            sections.length - 1
          );
          setActiveIndex(idx);
        },
      },
    });

    return () => {
      tl.kill();
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <section className={styles.section} ref={containerRef}>
      {/* Sticky viewport with 3D scene + info */}
      <div className={styles.sticky}>
        {/* 3D Canvas */}
        <div className={styles.canvasWrap}>
          <Canvas
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
            dpr={[1, 2]}
          >
            <SceneSetup />
            <ambientLight intensity={0.5} />
            <directionalLight position={[5, 8, 5]} intensity={1.5} />
            <directionalLight position={[-4, 4, -4]} intensity={0.3} color="#9b4fe0" />
            <pointLight position={[0, 4, 3]} intensity={0.4} color="#3aad62" />
            <Suspense fallback={null}>
              <PlantModel rotationRef={rotationRef} />
              <Environment preset="forest" environmentIntensity={0.3} />
            </Suspense>
          </Canvas>
        </div>

        {/* Info panels */}
        <div className={styles.infoSide}>
          {sections.map((section, i) => (
            <div
              key={i}
              ref={(el) => (infoRefs.current[i] = el)}
              className={`${styles.infoPanel} ${activeIndex === i ? styles.active : ''}`}
            >
              <span className={styles.label}>{section.label}</span>
              <h2 className={styles.heading}>{section.heading}</h2>
              <p className={styles.body}>{section.body}</p>
            </div>
          ))}
        </div>

        {/* Scroll progress dots */}
        <div className={styles.dots}>
          {sections.map((_, i) => (
            <div
              key={i}
              className={`${styles.dot} ${activeIndex === i ? styles.dotActive : ''}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

useGLTF.preload('/sativa-plant.glb');
