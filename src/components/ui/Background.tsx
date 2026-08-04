"use client";

import { useState, useEffect } from "react";

interface Petal {
  id: number;
  left: number;
  delay: number;
  duration: number;
  size: number;
  rotation: number;
  opacity: number;
}

function generatePetals(): Petal[] {
  return Array.from({ length: 20 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 10,
    duration: 6 + Math.random() * 8,
    size: 8 + Math.random() * 16,
    rotation: Math.random() * 360,
    opacity: 0.15 + Math.random() * 0.2,
  }));
}

export default function Background() {
  const [petals, setPetals] = useState<Petal[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setPetals(generatePetals());
    setMounted(true);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#47206e] via-[#f8a3d3] to-[#F3EEFF]" />

      {/* Floating petals — only render after mount to avoid hydration mismatch */}
      {mounted &&
        petals.map((petal) => (
          <div
            key={petal.id}
            className="absolute"
            style={{
              left: `${petal.left}%`,
              top: "-5%",
              width: `${petal.size}px`,
              height: `${petal.size}px`,
              opacity: petal.opacity,
              animation: `petal-fall ${petal.duration}s ${petal.delay}s linear infinite`,
            }}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              style={{
                transform: `rotate(${petal.rotation}deg)`,
                width: "100%",
                height: "100%",
              }}
            >
              <ellipse
                cx="12"
                cy="12"
                rx="10"
                ry="8"
                fill="#CDB4FF"
                opacity="0.6"
              />
              <ellipse
                cx="12"
                cy="12"
                rx="6"
                ry="10"
                fill="#B89BFF"
                opacity="0.4"
              />
            </svg>
          </div>
        ))}

      {/* Ambient glowing orbs */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-[#382957] rounded-full blur-3xl opacity-10 animate-float-slow" />
      <div className="absolute bottom-1/3 right-1/4 w-48 h-48 bg-[#ff9ec7] rounded-full blur-3xl opacity-10 animate-float" />
      <div className="absolute top-2/3 left-2/3 w-40 h-40 bg-[#a2cde5] rounded-full blur-3xl opacity-10 animate-float-slow" />
    </div>
  );
}
