'use client';

import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface NodeNetworkProps {
  count?: number;
}

export function NodeNetwork({ count = 75 }: NodeNetworkProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const linesRef = useRef<THREE.LineSegments>(null);

  // Generate node positions and subtle drift velocities
  const [positions, velocities] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const vel = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 22;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 22;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 16;

      vel[i * 3] = (Math.random() - 0.5) * 0.006;
      vel[i * 3 + 1] = (Math.random() - 0.5) * 0.006;
      vel[i * 3 + 2] = (Math.random() - 0.5) * 0.004;
    }

    return [pos, vel];
  }, [count]);

  // Buffer geometry for connecting lines between close nodes
  const maxLines = count * 5;
  const linePositions = useMemo(() => new Float32Array(maxLines * 6), [maxLines]);

  const lineGeometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    return geo;
  }, [linePositions]);

  useFrame((state) => {
    if (!pointsRef.current || !linesRef.current) return;

    const time = state.clock.getElapsedTime();
    const posAttribute = pointsRef.current.geometry.attributes.position as THREE.BufferAttribute;
    const currentPos = posAttribute.array as Float32Array;

    // Update node positions with smooth drift and boundary bounce
    for (let i = 0; i < count; i++) {
      const idx = i * 3;
      currentPos[idx] += velocities[idx];
      currentPos[idx + 1] += velocities[idx + 1];
      currentPos[idx + 2] += velocities[idx + 2];

      if (Math.abs(currentPos[idx]) > 13) velocities[idx] *= -1;
      if (Math.abs(currentPos[idx + 1]) > 13) velocities[idx + 1] *= -1;
      if (Math.abs(currentPos[idx + 2]) > 10) velocities[idx + 2] *= -1;
    }

    posAttribute.needsUpdate = true;

    // Calculate restrained line connections between nearby nodes
    let lineCount = 0;
    const maxDist = 3.6;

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
          lineCount++;
        }
      }
    }

    lineGeometry.setDrawRange(0, lineCount * 2);
    const linePosAttr = lineGeometry.attributes.position as THREE.BufferAttribute;
    linePosAttr.needsUpdate = true;

    // Restrained camera float
    pointsRef.current.rotation.y = time * 0.015;
    linesRef.current.rotation.y = time * 0.015;
  });

  return (
    <group>
      {/* Network Nodes */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.11}
          color="#38bdf8"
          transparent
          opacity={0.65}
          sizeAttenuation
        />
      </points>

      {/* Network Connection Lines */}
      <lineSegments ref={linesRef} geometry={lineGeometry}>
        <lineBasicMaterial
          color="#6366f1"
          transparent
          opacity={0.14}
        />
      </lineSegments>
    </group>
  );
}
