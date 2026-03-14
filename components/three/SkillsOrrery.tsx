"use client";

import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Html, Float, MeshDistortMaterial, Environment } from "@react-three/drei";
import * as THREE from "three";
import type { Group, Mesh } from "three";
import { skillCategories } from "@/data/skills";

function SkillSphere({
  skill,
  position,
}: {
  skill: { name: string; color: string };
  position: [number, number, number];
}) {
  const meshRef = useRef<Mesh>(null);

  return (
    <group position={position}>
      <mesh ref={meshRef}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial
          color={skill.color}
          emissive={skill.color}
          emissiveIntensity={0.7}
          toneMapped={false}
        />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.2, 0.28, 32]} />
        <meshBasicMaterial color={skill.color} transparent opacity={0.3} toneMapped={false} />
      </mesh>
      <Html center distanceFactor={10} style={{ pointerEvents: "none", whiteSpace: "nowrap" }}>
        <span className="rounded-full bg-bg-primary/80 px-2 py-0.5 text-[10px] font-medium text-text-primary backdrop-blur-sm">
          {skill.name}
        </span>
      </Html>
    </group>
  );
}

function OrbitRing({
  radius,
  color,
  skills,
  speed,
  orbitIndex,
}: {
  radius: number;
  color: string;
  skills: { name: string; color: string }[];
  speed: number;
  orbitIndex: number;
}) {
  const groupRef = useRef<Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.rotation.y = t * speed * 0.3 + orbitIndex * 2;
    groupRef.current.rotation.x = Math.sin(t * 0.1 + orbitIndex) * 0.3;
  });

  return (
    <group ref={groupRef}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[radius, 0.01, 16, 100]} />
        <meshBasicMaterial color={color} transparent opacity={0.4} toneMapped={false} />
      </mesh>

      {skills.map((skill, i) => {
        const angle = (i / skills.length) * Math.PI * 2;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        return <SkillSphere key={skill.name} skill={skill} position={[x, 0, z]} />;
      })}
    </group>
  );
}

export default function SkillsOrrery() {
  const rootRef = useRef<Group>(null);
  const { pointer } = useThree();

  useFrame(() => {
    if (!rootRef.current) return;
    rootRef.current.rotation.y = THREE.MathUtils.damp(
      rootRef.current.rotation.y,
      pointer.x * 0.2,
      3,
      0.016
    );
    rootRef.current.rotation.x = THREE.MathUtils.damp(
      rootRef.current.rotation.x,
      -pointer.y * 0.15,
      3,
      0.016
    );
  });

  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[0, 0, 0]} intensity={1.5} color="#8b5cf6" />
      <pointLight position={[5, 5, 5]} intensity={0.3} color="#f472b6" />

      <Environment preset="city" />

      <group ref={rootRef}>
        <Float speed={2} floatIntensity={0.5}>
          <mesh>
            <sphereGeometry args={[0.5, 32, 32]} />
            <MeshDistortMaterial
              color="#8b5cf6"
              emissive="#8b5cf6"
              emissiveIntensity={0.7}
              roughness={0.1}
              metalness={0.9}
              distort={0.2}
              speed={3}
              toneMapped={false}
            />
          </mesh>
        </Float>

        {skillCategories.map((category, i) => (
          <OrbitRing
            key={category.name}
            radius={category.orbitRadius}
            color={category.color}
            skills={category.skills}
            speed={1 - i * 0.2}
            orbitIndex={i}
          />
        ))}
      </group>
    </>
  );
}
