'use client';

import React, { useRef, useMemo, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useReducedMotion } from '@/lib/hooks/use-reduced-motion';

interface HeroVisualProps {
  count?: number;
}

export function HeroVisual({ count = 110 }: HeroVisualProps) {
  const groupRef = useRef<THREE.Group>(null);
  const pointsRef = useRef<THREE.Points>(null);
  const linesRef = useRef<THREE.LineSegments>(null);
  const gridRef = useRef<THREE.GridHelper>(null);
  const pulsesRef = useRef<THREE.Points>(null);

  const prefersReducedMotion = useReducedMotion();
  const { viewport } = useThree();

  // 1. Generate node positions, velocities, colors, and initial pulse states
  const [positions, velocities, colors, pulseData] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const vel = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const pulse = new Float32Array(count * 4); // x, y, z, progress

    const colorSky = new THREE.Color('#38bdf8');
    const colorIndigo = new THREE.Color('#818cf8');
    const colorCyan = new THREE.Color('#06b6d4');

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 32;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 28;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 20;

      // Slow atmospheric drift
      vel[i * 3] = (Math.random() - 0.5) * 0.006;
      vel[i * 3 + 1] = (Math.random() - 0.5) * 0.006;
      vel[i * 3 + 2] = (Math.random() - 0.5) * 0.004;

      const pickColor = Math.random() > 0.5 ? colorSky : Math.random() > 0.5 ? colorIndigo : colorCyan;
      col[i * 3] = pickColor.r;
      col[i * 3 + 1] = pickColor.g;
      col[i * 3 + 2] = pickColor.b;

      // Pulse traveling along connections
      pulse[i * 4] = pos[i * 3];
      pulse[i * 4 + 1] = pos[i * 3 + 1];
      pulse[i * 4 + 2] = pos[i * 3 + 2];
      pulse[i * 4 + 3] = Math.random(); // random phase
    }

    return [pos, vel, col, pulse];
  }, [count]);

  // Buffer geometry for dynamic line connections
  const maxLines = count * 5;
  const linePositions = useMemo(() => new Float32Array(maxLines * 6), [maxLines]);
  const lineColors = useMemo(() => new Float32Array(maxLines * 6), [maxLines]);

  const lineGeometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(lineColors, 3));
    return geo;
  }, [linePositions, lineColors]);

  // Track window scroll for depth parallax
  const scrollYRef = useRef(0);
  useEffect(() => {
    const handleScroll = () => {
      scrollYRef.current = window.scrollY;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useFrame((state) => {
    if (!pointsRef.current || !linesRef.current || !groupRef.current) return;

    const time = state.clock.getElapsedTime();
    const posAttribute = pointsRef.current.geometry.attributes.position as THREE.BufferAttribute;
    const currentPos = posAttribute.array as Float32Array;

    // 1. Mouse Parallax Reaction (Desktop)
    const targetMouseX = state.pointer.x * 1.2;
    const targetMouseY = state.pointer.y * 1.2;

    // 2. Scroll Depth Shift
    const maxScroll = typeof document !== 'undefined' ? (document.documentElement.scrollHeight - window.innerHeight) || 1 : 1;
    const scrollProgress = scrollYRef.current / maxScroll;
    const targetScrollY = -scrollProgress * 6; // Move scene upward as user scrolls down

    if (!prefersReducedMotion) {
      // Smooth interpolation for rotational tilt and scroll depth offset
      groupRef.current.rotation.x += (targetMouseY * 0.08 + Math.sin(time * 0.2) * 0.02 - groupRef.current.rotation.x) * 0.04;
      groupRef.current.rotation.y += (targetMouseX * 0.08 + Math.cos(time * 0.15) * 0.02 - groupRef.current.rotation.y) * 0.04;
      groupRef.current.position.y += (targetScrollY - groupRef.current.position.y) * 0.05;

      // Animate background cyber grid translation
      if (gridRef.current) {
        gridRef.current.position.z = (time * 0.5) % 2 - 1;
        gridRef.current.rotation.x = Math.PI / 2.3;
      }

      // Continuous drifting node updates
      for (let i = 0; i < count; i++) {
        const idx = i * 3;
        currentPos[idx] += velocities[idx];
        currentPos[idx + 1] += velocities[idx + 1];
        currentPos[idx + 2] += velocities[idx + 2];

        // Smooth boundaries bounce
        if (Math.abs(currentPos[idx]) > 18) velocities[idx] *= -1;
        if (Math.abs(currentPos[idx + 1]) > 15) velocities[idx + 1] *= -1;
        if (Math.abs(currentPos[idx + 2]) > 12) velocities[idx + 2] *= -1;
      }

      posAttribute.needsUpdate = true;
    }

    // 3. Dynamic Network Line Connections Calculation
    let lineCount = 0;
    const maxDist = 4.2;
    const colorLineNear = new THREE.Color('#38bdf8');
    const colorLineFar = new THREE.Color('#818cf8');

    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        const dx = currentPos[i * 3] - currentPos[j * 3];
        const dy = currentPos[i * 3 + 1] - currentPos[j * 3 + 1];
        const dz = currentPos[i * 3 + 2] - currentPos[j * 3 + 2];
        const distSq = dx * dx + dy * dy + dz * dz;

        if (distSq < maxDist * maxDist && lineCount < maxLines) {
          const lIdx = lineCount * 6;
          linePositions[lIdx] = currentPos[i * 3];
          linePositions[lIdx + 1] = currentPos[i * 3 + 1];
          linePositions[lIdx + 2] = currentPos[i * 3 + 2];
          linePositions[lIdx + 3] = currentPos[j * 3];
          linePositions[lIdx + 4] = currentPos[j * 3 + 1];
          linePositions[lIdx + 5] = currentPos[j * 3 + 2];

          const alpha = 1 - Math.sqrt(distSq) / maxDist;
          const mixCol = colorLineNear.clone().lerp(colorLineFar, alpha);

          lineColors[lIdx] = mixCol.r;
          lineColors[lIdx + 1] = mixCol.g;
          lineColors[lIdx + 2] = mixCol.b;
          lineColors[lIdx + 3] = mixCol.r;
          lineColors[lIdx + 4] = mixCol.g;
          lineColors[lIdx + 5] = mixCol.b;

          lineCount++;
        }
      }
    }

    lineGeometry.setDrawRange(0, lineCount * 2);
    (lineGeometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
    (lineGeometry.attributes.color as THREE.BufferAttribute).needsUpdate = true;
  });

  return (
    <group ref={groupRef}>
      {/* LAYER 3: Cyber Grid Ground Plane */}
      <gridHelper
        ref={gridRef}
        args={[80, 40, '#0284c7', '#1e293b']}
        position={[0, -12, -5]}
      />

      {/* LAYER 4: Floating Particles Constellation */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
          <bufferAttribute
            attach="attributes-color"
            args={[colors, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.16}
          vertexColors
          transparent
          opacity={0.8}
          sizeAttenuation
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* LAYER 5: Network Line Segments */}
      <lineSegments ref={linesRef} geometry={lineGeometry}>
        <lineBasicMaterial
          vertexColors
          transparent
          opacity={0.22}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>
    </group>
  );
}
