"use client";

import { useRef, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import {
  MeshDistortMaterial,
  MeshWobbleMaterial,
  Environment,
} from "@react-three/drei";
import * as THREE from "three";
import type { Group, Mesh } from "three";
import ParticleField from "./ParticleField";
import FloatingGeometry from "./FloatingGeometry";

function CentralSphere() {
  const meshRef = useRef<Mesh>(null);
  const { pointer } = useThree();
  const distortRef = useRef(0.3);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime;

    // Breathing scale
    meshRef.current.scale.setScalar(1.8 + Math.sin(t * 0.5) * 0.08);

    // Rotation with z-axis drift
    meshRef.current.rotation.y = t * 0.15;
    meshRef.current.rotation.x = Math.sin(t * 0.1) * 0.1;
    meshRef.current.rotation.z = Math.sin(t * 0.08) * 0.15;

    // Mouse-reactive distortion
    const pointerDist = Math.sqrt(pointer.x * pointer.x + pointer.y * pointer.y);
    const targetDistort = THREE.MathUtils.lerp(0.6, 0.3, Math.min(pointerDist, 1));
    distortRef.current = THREE.MathUtils.lerp(distortRef.current, targetDistort, 0.05);

    // Update material properties
    const mat = meshRef.current.material as { distort?: number; emissiveIntensity?: number };
    if (mat.distort !== undefined) mat.distort = distortRef.current;
    if (mat.emissiveIntensity !== undefined) {
      mat.emissiveIntensity = 0.2 + Math.sin(t * 0.3) * 0.1 + 0.1;
    }
  });

  return (
    <mesh ref={meshRef} scale={1.8}>
      <icosahedronGeometry args={[1, 4]} />
      <MeshDistortMaterial
        color="#60A5FA"
        emissive="#3B82F6"
        emissiveIntensity={0.3}
        roughness={0.1}
        metalness={1}
        distort={0.3}
        speed={2}
        toneMapped={false}
      />
    </mesh>
  );
}

const orbitalConfigs = [
  { color: "#FDA4AF", orbitRadius: 3.5, orbitSpeed: 0.4, size: 0.35, geometryType: "octahedron" as const, tiltAngle: 0.3 },
  { color: "#22d3ee", orbitRadius: 4.2, orbitSpeed: 0.3, size: 0.25, geometryType: "dodecahedron" as const, tiltAngle: -0.5 },
  { color: "#34d399", orbitRadius: 3, orbitSpeed: 0.5, size: 0.3, geometryType: "torusKnot" as const, tiltAngle: 0.8 },
  { color: "#FCD34D", orbitRadius: 5, orbitSpeed: 0.25, size: 0.2, geometryType: "sphere" as const, tiltAngle: -0.2 },
];

function OrbitalElement({
  color,
  orbitRadius,
  orbitSpeed,
  size,
  geometryType,
  tiltAngle,
}: {
  color: string;
  orbitRadius: number;
  orbitSpeed: number;
  size: number;
  geometryType: "octahedron" | "dodecahedron" | "torusKnot" | "sphere";
  tiltAngle: number;
}) {
  const meshRef = useRef<Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime;
    const effectiveSpeed = orbitSpeed * (1 + Math.sin(t * 0.2) * 0.3);
    const phase = t * effectiveSpeed;

    // Elliptical orbit
    meshRef.current.position.x = Math.cos(phase) * orbitRadius;
    meshRef.current.position.z = Math.sin(phase) * orbitRadius * 0.6;
    meshRef.current.position.y = Math.sin(phase * 1.5) * 0.8;

    meshRef.current.rotation.x += 0.01;
    meshRef.current.rotation.y += 0.015;

    // Proximity scale pulse
    meshRef.current.scale.setScalar(size * (1 + Math.sin(phase) * 0.15));
  });

  const geometry = useMemo(() => {
    switch (geometryType) {
      case "octahedron": return <octahedronGeometry args={[size, 0]} />;
      case "dodecahedron": return <dodecahedronGeometry args={[size, 0]} />;
      case "torusKnot": return <torusKnotGeometry args={[size * 0.6, size * 0.2, 32, 8]} />;
      case "sphere": return <sphereGeometry args={[size, 16, 16]} />;
    }
  }, [geometryType, size]);

  return (
    <group rotation={[tiltAngle, 0, tiltAngle * 0.5]}>
      <mesh ref={meshRef}>
        {geometry}
        <MeshWobbleMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.2}
          roughness={0.2}
          metalness={0.8}
          factor={0.3}
          speed={1.5}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

export default function HeroScene() {
  const groupRef = useRef<Group>(null);
  const { pointer } = useThree();

  useFrame(() => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = THREE.MathUtils.damp(
      groupRef.current.rotation.y,
      pointer.x * 0.3,
      2.5,
      0.016
    );
    groupRef.current.rotation.x = THREE.MathUtils.damp(
      groupRef.current.rotation.x,
      -pointer.y * 0.2,
      2.5,
      0.016
    );
    groupRef.current.rotation.z = THREE.MathUtils.damp(
      groupRef.current.rotation.z,
      pointer.x * 0.05,
      2.5,
      0.016
    );
  });

  return (
    <>
      <ambientLight intensity={0.15} />
      <pointLight position={[10, 10, 10]} intensity={0.6} color="#60A5FA" />
      <pointLight position={[-10, -5, 5]} intensity={0.35} color="#FDA4AF" />
      <pointLight position={[0, 5, -10]} intensity={0.25} color="#22d3ee" />

      <Environment preset="night" />

      <ParticleField />

      <group ref={groupRef}>
        <CentralSphere />
        {orbitalConfigs.map((config) => (
          <OrbitalElement key={config.color} {...config} />
        ))}
      </group>

      {/* Ambient depth — single distant floating geometry */}
      <FloatingGeometry type="torus" position={[-8, 4, -5]} color="#60A5FA" scale={0.4} speed={0.3} />
    </>
  );
}
