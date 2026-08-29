'use client';

import React, { useRef, useMemo, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useReducedMotion } from '@/lib/hooks/use-reduced-motion';

interface CosmicSphereProps {
  scrollProgress: number; // 0 (top) to 1 (scrolled past hero)
  isMobile?: boolean;
  enterProgress: number; // 0 (start) to 1 (fully entered)
}

export function CosmicSphere({ scrollProgress, isMobile = false, enterProgress }: CosmicSphereProps) {
  const prefersReducedMotion = useReducedMotion();
  const groupRef = useRef<THREE.Group>(null);
  const particlePointsRef = useRef<THREE.Points>(null);
  const networkLinesRef = useRef<THREE.LineSegments>(null);
  const networkNodesRef = useRef<THREE.Points>(null);
  const orbitRing1Ref = useRef<THREE.Points>(null);
  const orbitRing2Ref = useRef<THREE.Points>(null);
  const coreGlowRef = useRef<THREE.Mesh>(null);
  const coronaRef = useRef<THREE.Mesh>(null);
  const dustRef = useRef<THREE.Points>(null);

  const baseRadius = isMobile ? 2.2 : 2.75;
  const particleCount = isMobile ? 1800 : 3800;
  const networkNodeCount = isMobile ? 50 : 95;
  const orbitCount1 = isMobile ? 250 : 500;
  const orbitCount2 = isMobile ? 200 : 400;
  const dustCount = isMobile ? 100 : 250;

  // -------------------------------------------------------------
  // 1. LAYER 1: Spherical Shell Particles (Living dynamic surface)
  // -------------------------------------------------------------
  const [shellPositions, shellInitialThetaPhi, shellColors, shellSizes, shellDriftSpeeds] = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    const thetaPhi = new Float32Array(particleCount * 3); // theta, phi, radius offset
    const cols = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);
    const drift = new Float32Array(particleCount * 3); // dTheta, dPhi, wavePhase

    const palette = [
      new THREE.Color('#38bdf8'), // Neon Sky Blue
      new THREE.Color('#06b6d4'), // Cyan
      new THREE.Color('#818cf8'), // Electric Indigo
      new THREE.Color('#a855f7'), // Cosmic Violet
      new THREE.Color('#3b82f6'), // Bright Blue
      new THREE.Color('#e0f2fe'), // Star White-Cyan
      new THREE.Color('#ffffff'), // Pure White Star
    ];

    for (let i = 0; i < particleCount; i++) {
      // Golden Spiral / Fibonacci distribution on sphere for uniform base density
      const y = 1 - (i / (particleCount - 1)) * 2; // y goes from 1 to -1
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const goldenAngle = Math.PI * (3 - Math.sqrt(5));
      const phi = goldenAngle * i;
      const theta = Math.acos(Math.max(-1, Math.min(1, y)));

      // Subtle radial thickness jitter
      const rOffset = (Math.random() - 0.5) * 0.28;
      const r = baseRadius + rOffset;

      const x = r * Math.sin(theta) * Math.cos(phi);
      const yPos = r * Math.cos(theta);
      const z = r * Math.sin(theta) * Math.sin(phi);

      pos[i * 3] = x;
      pos[i * 3 + 1] = yPos;
      pos[i * 3 + 2] = z;

      thetaPhi[i * 3] = theta;
      thetaPhi[i * 3 + 1] = phi;
      thetaPhi[i * 3 + 2] = rOffset;

      // Color selection with depth variation
      const col = palette[Math.floor(Math.random() * palette.length)];
      cols[i * 3] = col.r;
      cols[i * 3 + 1] = col.g;
      cols[i * 3 + 2] = col.b;

      // Particle size variation
      sizes[i] = Math.random() * (isMobile ? 0.08 : 0.11) + 0.035;

      // Dynamic surface drift parameters
      drift[i * 3] = (Math.random() - 0.5) * 0.08; // dTheta
      drift[i * 3 + 1] = (Math.random() * 0.15 + 0.05) * (Math.random() > 0.5 ? 1 : -1); // dPhi (orbital swirl)
      drift[i * 3 + 2] = Math.random() * Math.PI * 2; // random wave phase
    }

    return [pos, thetaPhi, cols, sizes, drift];
  }, [particleCount, baseRadius, isMobile]);

  // -------------------------------------------------------------
  // 2. LAYER 2: Neural Constellation Network (Surface node links)
  // -------------------------------------------------------------
  const [networkPositions, networkVelocities, networkColors] = useMemo(() => {
    const pos = new Float32Array(networkNodeCount * 3);
    const vel = new Float32Array(networkNodeCount * 3);
    const cols = new Float32Array(networkNodeCount * 3);

    const nodeColor = new THREE.Color('#38bdf8');
    const accentColor = new THREE.Color('#c084fc');

    for (let i = 0; i < networkNodeCount; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = baseRadius * 1.01;

      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);

      vel[i * 3] = (Math.random() - 0.5) * 0.004;
      vel[i * 3 + 1] = (Math.random() - 0.5) * 0.004;
      vel[i * 3 + 2] = (Math.random() - 0.5) * 0.004;

      const c = Math.random() > 0.7 ? accentColor : nodeColor;
      cols[i * 3] = c.r;
      cols[i * 3 + 1] = c.g;
      cols[i * 3 + 2] = c.b;
    }

    return [pos, vel, cols];
  }, [networkNodeCount, baseRadius]);

  const maxNetworkLines = networkNodeCount * 6;
  const linePositions = useMemo(() => new Float32Array(maxNetworkLines * 6), [maxNetworkLines]);
  const lineColors = useMemo(() => new Float32Array(maxNetworkLines * 6), [maxNetworkLines]);

  const networkLineGeometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(lineColors, 3));
    return geo;
  }, [linePositions, lineColors]);

  // -------------------------------------------------------------
  // 3. LAYER 3: Cosmic Accretion & Orbital Rings
  // -------------------------------------------------------------
  const [orbitPositions1, orbitColors1, orbitData1] = useMemo(() => {
    const pos = new Float32Array(orbitCount1 * 3);
    const cols = new Float32Array(orbitCount1 * 3);
    const data = new Float32Array(orbitCount1 * 3); // angle, speed, radius

    const colSky = new THREE.Color('#38bdf8');
    const colCyan = new THREE.Color('#67e8f9');

    for (let i = 0; i < orbitCount1; i++) {
      const angle = (i / orbitCount1) * Math.PI * 2 + (Math.random() - 0.5) * 0.3;
      const speed = Math.random() * 0.4 + 0.3;
      const r = baseRadius * 1.35 + (Math.random() - 0.5) * 0.45;
      const zOffset = (Math.random() - 0.5) * 0.3;

      pos[i * 3] = Math.cos(angle) * r;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 0.15;
      pos[i * 3 + 2] = Math.sin(angle) * r + zOffset;

      const c = Math.random() > 0.4 ? colSky : colCyan;
      cols[i * 3] = c.r;
      cols[i * 3 + 1] = c.g;
      cols[i * 3 + 2] = c.b;

      data[i * 3] = angle;
      data[i * 3 + 1] = speed;
      data[i * 3 + 2] = r;
    }

    return [pos, cols, data];
  }, [orbitCount1, baseRadius]);

  const [orbitPositions2, orbitColors2, orbitData2] = useMemo(() => {
    const pos = new Float32Array(orbitCount2 * 3);
    const cols = new Float32Array(orbitCount2 * 3);
    const data = new Float32Array(orbitCount2 * 3); // angle, speed, radius

    const colViolet = new THREE.Color('#a855f7');
    const colIndigo = new THREE.Color('#818cf8');

    for (let i = 0; i < orbitCount2; i++) {
      const angle = (i / orbitCount2) * Math.PI * 2 + (Math.random() - 0.5) * 0.3;
      const speed = -(Math.random() * 0.35 + 0.25); // counter-rotation
      const r = baseRadius * 1.55 + (Math.random() - 0.5) * 0.5;
      const zOffset = (Math.random() - 0.5) * 0.35;

      pos[i * 3] = Math.cos(angle) * r;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 0.2;
      pos[i * 3 + 2] = Math.sin(angle) * r + zOffset;

      const c = Math.random() > 0.5 ? colViolet : colIndigo;
      cols[i * 3] = c.r;
      cols[i * 3 + 1] = c.g;
      cols[i * 3 + 2] = c.b;

      data[i * 3] = angle;
      data[i * 3 + 1] = speed;
      data[i * 3 + 2] = r;
    }

    return [pos, cols, data];
  }, [orbitCount2, baseRadius]);

  // -------------------------------------------------------------
  // 4. LAYER 4: Deep Cosmic Star Dust (Background Ambient)
  // -------------------------------------------------------------
  const [dustPositions, dustColors] = useMemo(() => {
    const pos = new Float32Array(dustCount * 3);
    const cols = new Float32Array(dustCount * 3);
    const dustCol = new THREE.Color('#7dd3fc');

    for (let i = 0; i < dustCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 16;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 14;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2;

      cols[i * 3] = dustCol.r * (0.4 + Math.random() * 0.6);
      cols[i * 3 + 1] = dustCol.g * (0.4 + Math.random() * 0.6);
      cols[i * 3 + 2] = dustCol.b * (0.4 + Math.random() * 0.6);
    }
    return [pos, cols];
  }, [dustCount]);

  // -------------------------------------------------------------
  // Soft Radial Glow Textures
  // -------------------------------------------------------------
  const coreGlowTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d')!;
    const grad = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
    grad.addColorStop(0, 'rgba(56, 189, 248, 0.95)');
    grad.addColorStop(0.2, 'rgba(14, 165, 233, 0.65)');
    grad.addColorStop(0.5, 'rgba(99, 102, 241, 0.3)');
    grad.addColorStop(0.8, 'rgba(168, 85, 247, 0.1)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
    return new THREE.CanvasTexture(canvas);
  }, []);

  const coronaGlowTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d')!;
    const grad = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
    grad.addColorStop(0, 'rgba(56, 189, 248, 0.25)');
    grad.addColorStop(0.4, 'rgba(129, 140, 248, 0.18)');
    grad.addColorStop(0.7, 'rgba(168, 85, 247, 0.08)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
    return new THREE.CanvasTexture(canvas);
  }, []);

  const particleDotTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext('2d')!;
    const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    grad.addColorStop(0.3, 'rgba(186, 230, 253, 0.9)');
    grad.addColorStop(0.7, 'rgba(56, 189, 248, 0.4)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(32, 32, 32, 0, Math.PI * 2);
    ctx.fill();
    return new THREE.CanvasTexture(canvas);
  }, []);

  // -------------------------------------------------------------
  // Animation Frame Loop
  // -------------------------------------------------------------
  useFrame((state, delta) => {
    if (!groupRef.current) return;

    // Exit early if hero is fully scrolled out
    if (scrollProgress >= 1.0) {
      groupRef.current.visible = false;
      return;
    }
    groupRef.current.visible = true;

    const time = state.clock.getElapsedTime();

    // 1. Organic Breathing & Pulsing
    const breathingFactor = 1 + Math.sin(time * 1.6) * 0.025 + Math.sin(time * 3.1) * 0.012;
    const energyPulse = Math.sin(time * 2.2) * 0.5 + 0.5; // 0 to 1

    // 2. Main Sphere Continuous Slow Axial & Organic Rotation
    if (!prefersReducedMotion) {
      groupRef.current.rotation.y = time * 0.09;
      groupRef.current.rotation.x = Math.sin(time * 0.05) * 0.1 + 0.15;
      groupRef.current.rotation.z = Math.cos(time * 0.04) * 0.08;
    }

    // 3. Update Living Spherical Surface Particles
    if (particlePointsRef.current) {
      const posAttr = particlePointsRef.current.geometry.attributes.position as THREE.BufferAttribute;
      const currentPos = posAttr.array as Float32Array;

      for (let i = 0; i < particleCount; i++) {
        const idx = i * 3;
        const theta0 = shellInitialThetaPhi[idx];
        const phi0 = shellInitialThetaPhi[idx + 1];
        const rOffset = shellInitialThetaPhi[idx + 2];

        const dTheta = shellDriftSpeeds[idx];
        const dPhi = shellDriftSpeeds[idx + 1];
        const wavePhase = shellDriftSpeeds[idx + 2];

        // Living motion: flowing latitude/longitude drift + harmonic surface waves
        const curTheta = theta0 + Math.sin(time * 0.6 + wavePhase) * 0.08 * dTheta;
        const curPhi = phi0 + time * (0.04 * dPhi);

        // Multi-frequency harmonic ripple wave across the sphere surface
        const ripple =
          Math.sin(curTheta * 4.0 + time * 1.8 + wavePhase) * 0.04 +
          Math.cos(curPhi * 3.0 + time * 1.4) * 0.035 +
          Math.sin(time * 2.5 + curTheta * 6.0) * 0.02;

        const currentR = (baseRadius + rOffset + ripple) * breathingFactor;

        currentPos[idx] = currentR * Math.sin(curTheta) * Math.cos(curPhi);
        currentPos[idx + 1] = currentR * Math.cos(curTheta);
        currentPos[idx + 2] = currentR * Math.sin(curTheta) * Math.sin(curPhi);
      }

      posAttr.needsUpdate = true;
    }

    // 4. Update Neural Constellation Nodes & Dynamic Line Segments
    if (networkNodesRef.current && networkLinesRef.current) {
      const nodePosAttr = networkNodesRef.current.geometry.attributes.position as THREE.BufferAttribute;
      const nodePos = nodePosAttr.array as Float32Array;

      // Subtle node drift along spherical constraint
      for (let i = 0; i < networkNodeCount; i++) {
        const idx = i * 3;
        nodePos[idx] += networkVelocities[idx];
        nodePos[idx + 1] += networkVelocities[idx + 1];
        nodePos[idx + 2] += networkVelocities[idx + 2];

        // Project back to sphere radius to keep nodes on surface
        const currentDist = Math.sqrt(
          nodePos[idx] * nodePos[idx] +
          nodePos[idx + 1] * nodePos[idx + 1] +
          nodePos[idx + 2] * nodePos[idx + 2]
        );
        const targetR = baseRadius * 1.01 * breathingFactor;
        const scale = targetR / (currentDist || 1);

        nodePos[idx] *= scale;
        nodePos[idx + 1] *= scale;
        nodePos[idx + 2] *= scale;
      }
      nodePosAttr.needsUpdate = true;

      // Calculate dynamic constellation connections
      let lineIdx = 0;
      const maxConnectDist = isMobile ? 1.4 : 1.75;
      const maxDistSq = maxConnectDist * maxConnectDist;
      const colLineNear = new THREE.Color('#38bdf8');
      const colLineFar = new THREE.Color('#818cf8');

      for (let i = 0; i < networkNodeCount; i++) {
        for (let j = i + 1; j < networkNodeCount; j++) {
          const dx = nodePos[i * 3] - nodePos[j * 3];
          const dy = nodePos[i * 3 + 1] - nodePos[j * 3 + 1];
          const dz = nodePos[i * 3 + 2] - nodePos[j * 3 + 2];
          const distSq = dx * dx + dy * dy + dz * dz;

          if (distSq < maxDistSq && lineIdx < maxNetworkLines) {
            const lOffset = lineIdx * 6;
            linePositions[lOffset] = nodePos[i * 3];
            linePositions[lOffset + 1] = nodePos[i * 3 + 1];
            linePositions[lOffset + 2] = nodePos[i * 3 + 2];
            linePositions[lOffset + 3] = nodePos[j * 3];
            linePositions[lOffset + 4] = nodePos[j * 3 + 1];
            linePositions[lOffset + 5] = nodePos[j * 3 + 2];

            const alpha = 1.0 - Math.sqrt(distSq) / maxConnectDist;
            const pulseGlow = 0.7 + 0.3 * Math.sin(time * 4.0 + (i + j));
            const mixCol = colLineNear.clone().lerp(colLineFar, 1 - alpha);

            lineColors[lOffset] = mixCol.r * alpha * pulseGlow;
            lineColors[lOffset + 1] = mixCol.g * alpha * pulseGlow;
            lineColors[lOffset + 2] = mixCol.b * alpha * pulseGlow;
            lineColors[lOffset + 3] = mixCol.r * alpha * pulseGlow;
            lineColors[lOffset + 4] = mixCol.g * alpha * pulseGlow;
            lineColors[lOffset + 5] = mixCol.b * alpha * pulseGlow;

            lineIdx++;
          }
        }
      }

      networkLineGeometry.setDrawRange(0, lineIdx * 2);
      (networkLineGeometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
      (networkLineGeometry.attributes.color as THREE.BufferAttribute).needsUpdate = true;
    }

    // 5. Update Orbital Accretion Rings
    if (orbitRing1Ref.current) {
      const posAttr = orbitRing1Ref.current.geometry.attributes.position as THREE.BufferAttribute;
      const pos = posAttr.array as Float32Array;

      for (let i = 0; i < orbitCount1; i++) {
        const angle = orbitData1[i * 3] + time * orbitData1[i * 3 + 1] * 0.4;
        const r = orbitData1[i * 3 + 2];
        pos[i * 3] = Math.cos(angle) * r;
        pos[i * 3 + 2] = Math.sin(angle) * r;
      }
      posAttr.needsUpdate = true;
      orbitRing1Ref.current.rotation.x = Math.PI / 4.2;
      orbitRing1Ref.current.rotation.z = Math.sin(time * 0.1) * 0.15 + 0.2;
    }

    if (orbitRing2Ref.current) {
      const posAttr = orbitRing2Ref.current.geometry.attributes.position as THREE.BufferAttribute;
      const pos = posAttr.array as Float32Array;

      for (let i = 0; i < orbitCount2; i++) {
        const angle = orbitData2[i * 3] + time * orbitData2[i * 3 + 1] * 0.35;
        const r = orbitData2[i * 3 + 2];
        pos[i * 3] = Math.cos(angle) * r;
        pos[i * 3 + 2] = Math.sin(angle) * r;
      }
      posAttr.needsUpdate = true;
      orbitRing2Ref.current.rotation.x = -Math.PI / 3.2;
      orbitRing2Ref.current.rotation.y = time * 0.05;
    }

    // 6. Update Inner Core Glow & Corona
    if (coreGlowRef.current) {
      const coreScale = (baseRadius * 1.15) * (1 + Math.sin(time * 1.8) * 0.06);
      coreGlowRef.current.scale.set(coreScale, coreScale, coreScale);
      coreGlowRef.current.quaternion.copy(state.camera.quaternion); // Always face camera
    }

    if (coronaRef.current) {
      const coronaScale = (baseRadius * 1.9) * (1 + Math.cos(time * 1.2) * 0.04);
      coronaRef.current.scale.set(coronaScale, coronaScale, coronaScale);
      coronaRef.current.quaternion.copy(state.camera.quaternion);
    }

    // 7. Ambient Dust Parallax
    if (dustRef.current) {
      dustRef.current.rotation.y = time * 0.02;
    }

    // -------------------------------------------------------------
    // ENTER & SCROLL EXIT COMPOSITION
    // -------------------------------------------------------------
    // Enter factor: smooth ease-out expansion from 0 to 1
    const enterFactor = Math.min(1, Math.max(0, enterProgress));

    // Scroll exit factor: as scrollProgress goes 0 -> 1
    // scale decreases, opacity fades, moves backward in Z
    const exitScale = Math.max(0.01, 1 - scrollProgress * 0.7);
    const exitOpacity = Math.max(0, 1 - scrollProgress * 1.3);
    const exitZ = -scrollProgress * 7;
    const exitY = scrollProgress * 2.5;

    const finalScale = enterFactor * exitScale;
    groupRef.current.scale.set(finalScale, finalScale, finalScale);
    groupRef.current.position.z = exitZ;
    groupRef.current.position.y = exitY;
  });

  const opacityMultiplier = Math.max(0, Math.min(1, enterProgress * (1 - scrollProgress * 1.2)));

  return (
    <group ref={groupRef}>
      {/* Dynamic Cosmic Lighting inside the orb */}
      <pointLight position={[0, 0, 0]} intensity={1.8 * opacityMultiplier} color="#38bdf8" distance={12} />
      <pointLight position={[baseRadius * 1.2, baseRadius * 0.8, baseRadius * 0.8]} intensity={1.2 * opacityMultiplier} color="#a855f7" distance={15} />
      <pointLight position={[-baseRadius * 1.2, -baseRadius * 0.8, baseRadius]} intensity={0.9 * opacityMultiplier} color="#06b6d4" distance={15} />

      {/* Volumetric Inner Core Glow Billboard */}
      <mesh ref={coreGlowRef} position={[0, 0, 0]}>
        <planeGeometry args={[2, 2]} />
        <meshBasicMaterial
          map={coreGlowTexture}
          transparent
          opacity={0.75 * opacityMultiplier}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {/* Atmospheric Corona Aura Billboard */}
      <mesh ref={coronaRef} position={[0, 0, -0.2]}>
        <planeGeometry args={[2, 2]} />
        <meshBasicMaterial
          map={coronaGlowTexture}
          transparent
          opacity={0.6 * opacityMultiplier}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {/* Main Living Particle Shell */}
      <points ref={particlePointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[shellPositions, 3]} />
          <bufferAttribute attach="attributes-color" args={[shellColors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          map={particleDotTexture}
          size={isMobile ? 0.12 : 0.16}
          vertexColors
          transparent
          opacity={0.88 * opacityMultiplier}
          sizeAttenuation
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {/* Neural Constellation Surface Nodes */}
      <points ref={networkNodesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[networkPositions, 3]} />
          <bufferAttribute attach="attributes-color" args={[networkColors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          map={particleDotTexture}
          size={isMobile ? 0.16 : 0.22}
          vertexColors
          transparent
          opacity={0.95 * opacityMultiplier}
          sizeAttenuation
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {/* Neural Constellation Dynamic Lines */}
      <lineSegments ref={networkLinesRef} geometry={networkLineGeometry}>
        <lineBasicMaterial
          vertexColors
          transparent
          opacity={0.35 * opacityMultiplier}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </lineSegments>

      {/* Accretion Orbit Ring 1 (Cyan/Sky) */}
      <points ref={orbitRing1Ref}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[orbitPositions1, 3]} />
          <bufferAttribute attach="attributes-color" args={[orbitColors1, 3]} />
        </bufferGeometry>
        <pointsMaterial
          map={particleDotTexture}
          size={isMobile ? 0.08 : 0.1}
          vertexColors
          transparent
          opacity={0.7 * opacityMultiplier}
          sizeAttenuation
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {/* Accretion Orbit Ring 2 (Violet/Indigo) */}
      <points ref={orbitRing2Ref}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[orbitPositions2, 3]} />
          <bufferAttribute attach="attributes-color" args={[orbitColors2, 3]} />
        </bufferGeometry>
        <pointsMaterial
          map={particleDotTexture}
          size={isMobile ? 0.07 : 0.09}
          vertexColors
          transparent
          opacity={0.65 * opacityMultiplier}
          sizeAttenuation
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {/* Distant Cosmic Dust */}
      <points ref={dustRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[dustPositions, 3]} />
          <bufferAttribute attach="attributes-color" args={[dustColors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          map={particleDotTexture}
          size={0.06}
          vertexColors
          transparent
          opacity={0.45 * opacityMultiplier}
          sizeAttenuation
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>
    </group>
  );
}
