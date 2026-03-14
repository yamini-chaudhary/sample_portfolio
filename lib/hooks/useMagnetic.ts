"use client";

import { useRef, useCallback, useState } from "react";

interface MagneticOffset {
  x: number;
  y: number;
}

export function useMagnetic(strength = 0.3, range = 100) {
  const ref = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState<MagneticOffset>({ x: 0, y: 0 });

  const onMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const distX = e.clientX - centerX;
      const distY = e.clientY - centerY;
      const dist = Math.sqrt(distX * distX + distY * distY);

      if (dist < range) {
        const pull = (1 - dist / range) * strength;
        setOffset({ x: distX * pull, y: distY * pull });
      } else {
        setOffset({ x: 0, y: 0 });
      }
    },
    [strength, range]
  );

  const onMouseLeave = useCallback(() => {
    setOffset({ x: 0, y: 0 });
  }, []);

  return { ref, offset, onMouseMove, onMouseLeave };
}
