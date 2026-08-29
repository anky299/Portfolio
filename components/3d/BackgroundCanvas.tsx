'use client';

import React from 'react';
import { Canvas } from '@react-three/fiber';
import { useReducedMotion } from '@/lib/hooks/use-reduced-motion';
import { useWebGLSupport } from '@/lib/hooks/use-webgl-support';
import { CanvasFallback } from '@/components/ui/CanvasFallback';
import { WebGLBoundary } from '@/components/3d/WebGLBoundary';
import { HeroVisual } from '@/components/3d/HeroVisual';

export function BackgroundCanvas() {
  const prefersReducedMotion = useReducedMotion();
  const hasWebGL = useWebGLSupport();

  // Return 2D CSS grid fallback when WebGL is unsupported or reduced motion is requested
  if (prefersReducedMotion || !hasWebGL) {
    return <CanvasFallback />;
  }

  return (
    <div className="fixed inset-0 pointer-events-none z-0 bg-[#030712] overflow-hidden">
      {/* LAYER 1 & 2: Atmospheric Ambient Lighting Radial Gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-sky-950/25 via-[#030712]/90 to-[#030712]" />
      <div className="absolute top-1/4 -left-1/4 w-[600px] h-[600px] bg-sky-500/10 rounded-full blur-[140px] animate-pulse" />
      <div className="absolute bottom-1/4 -right-1/4 w-[700px] h-[700px] bg-indigo-500/10 rounded-full blur-[160px] animate-pulse" />

      {/* 2D Grid fallback overlay */}
      <CanvasFallback />

      {/* 3D WebGL Multi-Layer Universe Canvas */}
      <WebGLBoundary fallback={<CanvasFallback />}>
        <Canvas
          camera={{ position: [0, 0, 11], fov: 60 }}
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          className="w-full h-full"
        >
          <ambientLight intensity={0.6} />
          <pointLight position={[10, 10, 10]} intensity={0.8} color="#38bdf8" />
          <HeroVisual count={110} />
        </Canvas>
      </WebGLBoundary>
    </div>
  );
}
