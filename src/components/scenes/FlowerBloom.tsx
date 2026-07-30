"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { playSound } from "@/src/lib/audio";

interface FlowerBloomProps {
  onComplete: () => void;
}

export default function FlowerBloom({ onComplete }: FlowerBloomProps) {
  const [stage, setStage] = useState<number>(0);
  const [showText, setShowText] = useState(false);
  const [touched, setTouched] = useState(false);

  // Bloom stages: 0=stem, 1=leaves, 2=bud, 3=petals, 4=bloomed, 5=show text
  useEffect(() => {
    const stages = [
      { delay: 300, stage: 1 },   // stem appears
      { delay: 1000, stage: 2 },  // leaves
      { delay: 1700, stage: 3 },  // bud
      { delay: 2400, stage: 4 },  // petals
      { delay: 3500, stage: 5 },  // bloomed -> show text
    ];

    stages.forEach(({ delay, stage }) => {
      setTimeout(() => setStage(stage), delay);
    });
  }, []);

  useEffect(() => {
    if (stage >= 4) {
      playSound("flower");
    }
  }, [stage]);

  useEffect(() => {
    if (stage >= 5) {
      const timer = setTimeout(() => setShowText(true), 600);
      return () => clearTimeout(timer);
    }
  }, [stage]);

  const handleFlowerTouch = useCallback(() => {
    if (touched || stage < 5) return;
    setTouched(true);
    playSound("click");
    playSound("swoosh");
    setTimeout(() => {
      onComplete();
    }, 1200);
  }, [touched, stage, onComplete]);

  return (
    <motion.div
      className="relative flex flex-col items-center justify-center min-h-dvh w-full px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
      transition={{ duration: 0.6, ease: [0.43, 0.13, 0.23, 0.96] }}
    >
      {/* Flower SVG */}
      <motion.div
        className="relative"
        onClick={handleFlowerTouch}
        whileHover={stage >= 5 && !touched ? { scale: 1.05 } : {}}
        whileTap={stage >= 5 && !touched ? { scale: 0.95 } : {}}
        animate={touched ? {
          scale: [1, 1.1, 1],
          rotate: [0, -5, 5, -3, 0],
        } : {}}
        transition={touched ? { duration: 0.8 } : {}}
      >
        <svg
          viewBox="0 0 200 280"
          className="w-56 h-80 sm:w-64 sm:h-96"
        >
          {/* Stem */}
          <AnimatePresence>
            {stage >= 1 && (
              <motion.g
                initial={{ scaleY: 0, originY: 1 }}
                animate={{ scaleY: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              >
                <path
                  d="M100 260 Q98 220 100 180 Q102 140 100 100"
                  stroke="#B89BFF"
                  strokeWidth="4"
                  fill="none"
                  strokeLinecap="round"
                  opacity="0.4"
                />
                <path
                  d="M100 260 Q105 230 100 200 Q95 170 100 140"
                  stroke="#CDB4FF"
                  strokeWidth="3"
                  fill="none"
                  strokeLinecap="round"
                  opacity="0.3"
                />
              </motion.g>
            )}
          </AnimatePresence>

          {/* Leaves */}
          <AnimatePresence>
            {stage >= 2 && (
              <motion.g
                initial={{ scale: 0, originX: "100px", originY: "160px" }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
              >
                {/* Left leaf */}
                <ellipse
                  cx="75"
                  cy="160"
                  rx="22"
                  ry="10"
                  fill="#D7F5E9"
                  transform="rotate(-30 75 160)"
                  opacity="0.8"
                />
                <path
                  d="M75 160 L85 152"
                  stroke="#A78BFA"
                  strokeWidth="1"
                  opacity="0.3"
                />
                {/* Right leaf */}
                <ellipse
                  cx="125"
                  cy="140"
                  rx="20"
                  ry="9"
                  fill="#D7F5E9"
                  transform="rotate(25 125 140)"
                  opacity="0.8"
                />
                <path
                  d="M125 140 L115 133"
                  stroke="#A78BFA"
                  strokeWidth="1"
                  opacity="0.3"
                />
                {/* Extra small leaf */}
                <ellipse
                  cx="85"
                  cy="130"
                  rx="14"
                  ry="7"
                  fill="#D7F5E9"
                  transform="rotate(-15 85 130)"
                  opacity="0.6"
                />
              </motion.g>
            )}
          </AnimatePresence>

          {/* Bud / Petals */}
          <AnimatePresence>
            {stage >= 3 && (
              <motion.g
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.7, ease: [0.34, 1.56, 0.64, 1] }}
              >
                {/* Sepals (green base) */}
                <ellipse cx="100" cy="100" rx="16" ry="8" fill="#D7F5E9" opacity="0.6" />

                {/* Petals - outer ring */}
                {stage >= 4 && (
                  <>
                    <motion.ellipse
                      cx="85" cy="75" rx="18" ry="14"
                      fill="#CDB4FF" opacity="0.8"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0, duration: 0.4 }}
                      transform="rotate(-30 85 75)"
                    />
                    <motion.ellipse
                      cx="115" cy="75" rx="18" ry="14"
                      fill="#CDB4FF" opacity="0.8"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.15, duration: 0.4 }}
                      transform="rotate(30 115 75)"
                    />
                    <motion.ellipse
                      cx="85" cy="95" rx="18" ry="14"
                      fill="#B89BFF" opacity="0.7"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.3, duration: 0.4 }}
                      transform="rotate(-15 85 95)"
                    />
                    <motion.ellipse
                      cx="115" cy="95" rx="18" ry="14"
                      fill="#B89BFF" opacity="0.7"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.45, duration: 0.4 }}
                      transform="rotate(15 115 95)"
                    />

                    {/* Inner petals */}
                    <motion.ellipse
                      cx="100" cy="70" rx="14" ry="11"
                      fill="#FDFBFF" opacity="0.9"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.6, duration: 0.4 }}
                    />
                    <motion.ellipse
                      cx="100" cy="92" rx="13" ry="10"
                      fill="#FDFBFF" opacity="0.9"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.75, duration: 0.4 }}
                    />

                    {/* Center */}
                    <motion.circle
                      cx="100" cy="82" r="7"
                      fill="#FFD6E7" opacity="0.9"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.9, duration: 0.4 }}
                    />
                    <motion.circle
                      cx="100" cy="82" r="3"
                      fill="#FFD6E7"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 1.0, duration: 0.3 }}
                    />
                  </>
                )}
              </motion.g>
            )}
          </AnimatePresence>
        </svg>

        {/* Sparkles around flower */}
        {stage >= 4 && !touched && (
          <>
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <motion.div
                key={i}
                className="absolute w-1.5 h-1.5 bg-[#CDB4FF] rounded-full"
                style={{
                  left: `${40 + Math.random() * 20}%`,
                  top: `${10 + Math.random() * 30}%`,
                }}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: [0, 1, 0], scale: [0, 1, 0] }}
                transition={{
                  delay: i * 0.3,
                  duration: 2,
                  repeat: Infinity,
                  repeatDelay: 1,
                }}
              />
            ))}
          </>
        )}
      </motion.div>

      {/* "Touch the flower" text */}
      <AnimatePresence>
        {showText && !touched && (
          <motion.p
            className="mt-8 text-[#6B607A] text-base tracking-wider font-body"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            ✦ Touch the flower ✦
          </motion.p>
        )}
      </AnimatePresence>

      {/* Touched animation */}
      <AnimatePresence>
        {touched && (
          <motion.div
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {Array.from({ length: 12 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-3 h-3 bg-[#CDB4FF] rounded-full"
                initial={{
                  opacity: 1,
                  scale: 0.5,
                  x: 0,
                  y: 0,
                }}
                animate={{
                  opacity: 0,
                  scale: 1.5,
                  x: Math.cos((i / 12) * Math.PI * 2) * 80,
                  y: Math.sin((i / 12) * Math.PI * 2) * 80,
                }}
                transition={{ duration: 1, delay: i * 0.05, ease: "easeOut" }}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
