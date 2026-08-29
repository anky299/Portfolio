'use client';

import React, { useRef, useState, useEffect, useCallback } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useReducedMotion } from '@/lib/hooks/use-reduced-motion';
import { useWebGLSupport } from '@/lib/hooks/use-webgl-support';
import { WebGLBoundary } from '@/components/3d/WebGLBoundary';
import { CanvasFallback } from '@/components/ui/CanvasFallback';
import { CosmicSphere } from '@/components/3d/CosmicSphere';

interface SceneWrapperProps {
  scrollProgress: number;
  enterProgress: number;
  isMobile: boolean;
  mousePos: { x: number; y: number };
}

function CosmicScene({ scrollProgress, enterProgress, isMobile, mousePos }: SceneWrapperProps) {
  const rootGroupRef = useRef<THREE.Group>(null);
  const prefersReducedMotion = useReducedMotion();
  const { viewport } = useThree();

  // Position the cosmic sphere based on viewport size
  // On desktop: center-right (+2.4 to +2.7 in X)
  // On tablet: +1.2 in X
  // On mobile: centered (0 in X, slightly lower in Y)
  const isDesktop = viewport.width > 9.5;
  const isTablet = viewport.width > 6.5 && !isDesktop;

  const targetX = isDesktop ? 2.55 : isTablet ? 1.3 : 0;
  const targetY = isDesktop ? 0.05 : isTablet ? -0.1 : -0.7;

  useFrame((state, delta) => {
    if (!rootGroupRef.current) return;

    // Smooth lerp to responsive target base position
    rootGroupRef.current.position.x += (targetX - rootGroupRef.current.position.x) * 0.08;
    rootGroupRef.current.position.y += (targetY - rootGroupRef.current.position.y) * 0.08;

    // Desktop Interactive Cursor Parallax & Tilt
    if (!isMobile && !prefersReducedMotion) {
      const targetRotX = -mousePos.y * 0.25;
      const targetRotY = mousePos.x * 0.35;
      const targetShiftX = mousePos.x * 0.4;
      const targetShiftY = mousePos.y * 0.3;

      rootGroupRef.current.rotation.x += (targetRotX - rootGroupRef.current.rotation.x) * 0.05;
      rootGroupRef.current.rotation.y += (targetRotY - rootGroupRef.current.rotation.y) * 0.05;

      rootGroupRef.current.position.x += (targetX + targetShiftX - rootGroupRef.current.position.x) * 0.05;
      rootGroupRef.current.position.y += (targetY + targetShiftY - rootGroupRef.current.position.y) * 0.05;
    }
  });

  return (
    <group ref={rootGroupRef} position={[targetX, targetY, 0]}>
      <CosmicSphere
        scrollProgress={scrollProgress}
        enterProgress={enterProgress}
        isMobile={isMobile}
      />
    </group>
  );
}

interface CosmicOrbCanvasProps {
  heroRef?: React.RefObject<HTMLElement | null>;
}

export function CosmicOrbCanvas({ heroRef }: CosmicOrbCanvasProps) {
  const prefersReducedMotion = useReducedMotion();
  const hasWebGL = useWebGLSupport();

  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [enterProgress, setEnterProgress] = useState(0);
  const [isHeroVisible, setIsHeroVisible] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // 1. Detect screen size and touch device
  useEffect(() => {
    const checkMobile = () => {
      const isTouch = window.matchMedia('(pointer: coarse)').matches;
      const isNarrow = window.innerWidth < 768;
      setIsMobile(isTouch || isNarrow);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // 2. Entrance Animation (0 to 1 over 1.2 seconds)
  useEffect(() => {
    let startTime: number | null = null;
    let animId: number;

    const animateEnter = (time: number) => {
      if (!startTime) startTime = time;
      const elapsed = (time - startTime) / 1000;
      // Smooth cubic ease out
      const t = Math.min(1, elapsed / 1.2);
      const eased = 1 - Math.pow(1 - t, 3);
      setEnterProgress(eased);

      if (t < 1) {
        animId = requestAnimationFrame(animateEnter);
      }
    };

    animId = requestAnimationFrame(animateEnter);
    return () => cancelAnimationFrame(animId);
  }, []);

  // 3. Scroll tracking strictly relative to Hero section
  useEffect(() => {
    const handleScroll = () => {
      const heroEl = heroRef?.current || containerRef.current?.parentElement;
      if (!heroEl) return;

      const heroRect = heroEl.getBoundingClientRect();
      const heroHeight = heroRect.height || window.innerHeight;

      // When hero top is at 0, scrollProgress is 0.
      // When hero is scrolled half way up, progress is 0.5.
      // When hero is scrolled completely past top, progress is >= 1.0.
      const scrolled = Math.max(0, -heroRect.top);
      const progress = Math.min(1.2, scrolled / (heroHeight * 0.9));
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [heroRef]);

  // 4. Intersection Observer: Stop rendering completely when Hero is scrolled out of view
  useEffect(() => {
    const heroEl = heroRef?.current || containerRef.current?.parentElement;
    if (!heroEl) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsHeroVisible(entry.isIntersecting);
      },
      { threshold: [0, 0.05, 0.2] }
    );

    observer.observe(heroEl);
    return () => observer.disconnect();
  }, [heroRef]);

  // 5. Desktop Mouse Position Tracking (Normalized -1 to +1)
  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (window.innerWidth < 768) return;
    const x = (e.clientX / window.innerWidth) * 2 - 1;
    const y = -(e.clientY / window.innerHeight) * 2 + 1;
    setMousePos({ x, y });
  }, []);

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [handleMouseMove]);

  if (prefersReducedMotion || !hasWebGL) {
    return <CanvasFallback />;
  }

  // When hero is not visible, unmount/pause WebGL canvas to save 100% GPU
  if (!isHeroVisible && scrollProgress >= 1.0) {
    return <div ref={containerRef} className="absolute inset-0 pointer-events-none" />;
  }

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Subtle deep space background backing */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,rgba(14,165,233,0.15),rgba(3,7,18,0.9)_60%,#030712_100%)] pointer-events-none" />

      {/* Atmospheric Nebula Lighting Glows */}
      <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-sky-500/10 rounded-full blur-[140px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-1/4 right-1/3 w-[450px] h-[450px] bg-purple-500/10 rounded-full blur-[160px] pointer-events-none" />

      {/* Hero 3D WebGL Canvas */}
      <WebGLBoundary fallback={<CanvasFallback />}>
        <Canvas
          camera={{ position: [0, 0, 8.5], fov: 48 }}
          dpr={isMobile ? [1, 1.25] : [1, 1.5]}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
          }}
          className="w-full h-full"
        >
          <ambientLight intensity={0.5} />
          <CosmicScene
            scrollProgress={scrollProgress}
            enterProgress={enterProgress}
            isMobile={isMobile}
            mousePos={mousePos}
          />
        </Canvas>
      </WebGLBoundary>
    </div>
  );
}
