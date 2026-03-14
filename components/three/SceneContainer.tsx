"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Preload } from "@react-three/drei";
import { Suspense, useMemo, type ReactNode, type MutableRefObject } from "react";
import {
  EffectComposer,
  Bloom,
  Vignette,
  ChromaticAberration,
  ToneMapping,
} from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import * as THREE from "three";

interface SceneContainerProps {
  children: ReactNode;
  className?: string;
  camera?: { position: [number, number, number]; fov: number };
  enablePostProcessing?: boolean;
  scrollVelocityRef?: MutableRefObject<number>;
}

function ScrollVelocityChromaticBridge({
  scrollVelocityRef,
  chromaticOffset,
}: {
  scrollVelocityRef: MutableRefObject<number>;
  chromaticOffset: THREE.Vector2;
}) {
  useFrame(() => {
    const speed = Math.min(Math.abs(scrollVelocityRef.current) / 2000, 1);
    const offset = 0.0005 + speed * 0.0025;
    chromaticOffset.set(offset, offset);
  });
  return null;
}

export default function SceneContainer({
  children,
  className = "",
  camera = { position: [0, 0, 8], fov: 60 },
  enablePostProcessing = true,
  scrollVelocityRef,
}: SceneContainerProps) {
  const chromaticOffset = useMemo(() => new THREE.Vector2(0.0005, 0.0005), []);

  return (
    <Canvas
      className={className}
      camera={camera}
      dpr={[1, 1.25]}
      gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
      style={{ pointerEvents: "auto" }}
    >
      <Suspense fallback={null}>
        {children}

        {scrollVelocityRef && (
          <ScrollVelocityChromaticBridge
            scrollVelocityRef={scrollVelocityRef}
            chromaticOffset={chromaticOffset}
          />
        )}

        {enablePostProcessing && (
          <EffectComposer>
            <Bloom
              luminanceThreshold={0.4}
              intensity={0.8}
              mipmapBlur
            />
            <Vignette
              offset={0.3}
              darkness={0.6}
              blendFunction={BlendFunction.NORMAL}
            />
            <ChromaticAberration
              offset={chromaticOffset}
              radialModulation={false}
              modulationOffset={0}
            />
            <ToneMapping />
          </EffectComposer>
        )}
        <Preload all />
      </Suspense>
    </Canvas>
  );
}
