"use client";

import { useRef } from "react";
import { Float } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import type { Mesh } from "three";

type GeometryType =
  | "icosahedron"
  | "torusKnot"
  | "octahedron"
  | "sphere"
  | "dodecahedron"
  | "torus";

interface FloatingGeometryProps {
  type: GeometryType;
  position: [number, number, number];
  color: string;
  scale?: number;
  speed?: number;
  rotationIntensity?: number;
  floatIntensity?: number;
}

function GeometryMesh({ type, scale = 1 }: { type: GeometryType; scale: number }) {
  switch (type) {
    case "icosahedron":
      return <icosahedronGeometry args={[scale, 0]} />;
    case "torusKnot":
      return <torusKnotGeometry args={[scale * 0.6, scale * 0.2, 64, 16]} />;
    case "octahedron":
      return <octahedronGeometry args={[scale, 0]} />;
    case "sphere":
      return <sphereGeometry args={[scale, 32, 32]} />;
    case "dodecahedron":
      return <dodecahedronGeometry args={[scale, 0]} />;
    case "torus":
      return <torusGeometry args={[scale * 0.8, scale * 0.3, 16, 32]} />;
  }
}

export default function FloatingGeometry({
  type,
  position,
  color,
  scale = 0.5,
  speed = 1,
  rotationIntensity = 1,
  floatIntensity = 1,
}: FloatingGeometryProps) {
  const meshRef = useRef<Mesh>(null);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.3 * speed;
      meshRef.current.rotation.y += delta * 0.2 * speed;
    }
  });

  return (
    <Float
      speed={speed * 2}
      rotationIntensity={rotationIntensity}
      floatIntensity={floatIntensity}
    >
      <mesh ref={meshRef} position={position}>
        <GeometryMesh type={type} scale={scale} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.4}
          roughness={0.3}
          metalness={0.8}
          toneMapped={false}
        />
      </mesh>
    </Float>
  );
}
