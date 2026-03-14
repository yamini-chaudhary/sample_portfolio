"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";

const count = 1000;

// Generate particle data outside component to avoid impure function lint errors
function generateParticles() {
  const pos = new Float32Array(count * 3);
  const off = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    const radius = 20 + Math.random() * 40;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    pos[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    pos[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
    pos[i * 3 + 2] = radius * Math.cos(phi);
    off[i] = Math.random() * Math.PI * 2;
  }
  return { positions: pos, offsets: off };
}

const particleData = generateParticles();
const originalPositions = new Float32Array(particleData.positions);

export default function ParticleField() {
  const pointsRef = useRef<THREE.Points>(null);
  const { positions, offsets } = particleData;

  useFrame((state) => {
    if (!pointsRef.current) return;
    const t = state.clock.elapsedTime;
    const posAttr = pointsRef.current.geometry.attributes.position;
    const arr = posAttr.array as Float32Array;

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      arr[i3] = originalPositions[i3] + Math.sin(t * 0.3 + offsets[i]) * 0.5;
      arr[i3 + 1] = originalPositions[i3 + 1] + Math.cos(t * 0.2 + offsets[i] * 1.3) * 0.5;
      arr[i3 + 2] = originalPositions[i3 + 2] + Math.sin(t * 0.25 + offsets[i] * 0.7) * 0.5;
    }

    posAttr.needsUpdate = true;
    pointsRef.current.rotation.y = t * 0.02;
  });

  return (
    <Points ref={pointsRef} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#60A5FA"
        size={0.08}
        sizeAttenuation
        depthWrite={false}
        opacity={0.35}
        blending={THREE.AdditiveBlending}
      />
    </Points>
  );
}
