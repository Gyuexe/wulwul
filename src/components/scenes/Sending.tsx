"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { playSound } from "@/src/lib/audio";

interface SendingProps {
  impressionText: string;
  onComplete: () => void;
}

export default function Sending({ impressionText, onComplete }: SendingProps) {
  const [stage, setStage] = useState<number>(0);
  // 0: envelope appears with message
  // 1: envelope closes
  // 2: envelope flies up
  // 3: sending text

  useEffect(() => {
    playSound("envelope");

    const timers = [
      setTimeout(() => setStage(1), 1500), // close
      setTimeout(() => {
        playSound("swoosh");
        setStage(2);
      }, 2500), // fly
      setTimeout(() => setStage(3), 3500), // sending
      setTimeout(() => {
        playSound("swoosh");
        onComplete();
      }, 5500), // done
    ];

    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <motion.div
      className="relative flex flex-col items-center justify-center min-h-dvh w-full px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Clouds / sparkles in background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 6 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            initial={{ opacity: 0, x: -20, y: 0 }}
            animate={
              stage >= 2
                ? {
                    opacity: [0, 0.3, 0],
                    x: [0, 60 + i * 20],
                    y: [0, -20 + i * 10],
                  }
                : {}
            }
            transition={{
              delay: i * 0.3,
              duration: 3,
              repeat: stage >= 2 ? Infinity : 0,
              repeatDelay: 2,
            }}
            style={{
              left: `${20 + i * 15}%`,
              top: `${30 + i * 8}%`,
            }}
          >
            <div
              className="bg-[#CDB4FF] rounded-full blur-sm"
              style={{
                width: `${16 + i * 4}px`,
                height: `${10 + i * 2}px`,
              }}
            />
          </motion.div>
        ))}
      </div>

      {/* Envelope */}
      <motion.div
        className="relative w-48 h-32 sm:w-56 sm:h-36"
        animate={
          stage >= 2
            ? { y: -200, scale: 0.6, rotate: -10 }
            : stage === 1
            ? { scale: 1, y: 0 }
            : { scale: 1.05 }
        }
        transition={{ duration: 0.8, ease: [0.43, 0.13, 0.23, 0.96] }}
      >
        <div className="absolute inset-0 bg-[#FFF8FC] rounded-2xl shadow-story" />

        {/* Envelope flap */}
        <motion.div
          className="absolute top-0 left-0 right-0 h-3/5 bg-[#FDFBFF] rounded-t-2xl origin-top"
          style={{ clipPath: "polygon(0 0, 50% 65%, 100% 0)" }}
          animate={stage >= 1 ? { rotateX: 0 } : { rotateX: 180 }}
          transition={{ duration: 0.5, delay: stage === 1 ? 0 : 0 }}
        />

        {/* Message snippet inside */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center p-4"
          animate={stage >= 1 ? { opacity: 0 } : { opacity: 1 }}
        >
          <div className="text-center">
            <div className="w-20 h-1.5 bg-[#CDB4FF]/30 rounded-full mx-auto mb-2" />
            <div className="w-16 h-1.5 bg-[#CDB4FF]/20 rounded-full mx-auto mb-2" />
            <div className="w-12 h-1.5 bg-[#CDB4FF]/20 rounded-full mx-auto" />
          </div>
        </motion.div>

        {/* Seal */}
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 z-10"
          animate={stage >= 1 ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
          transition={{ duration: 0.3, delay: 0.5 }}
        >
          <div className="w-full h-full bg-[#CDB4FF] rounded-full flex items-center justify-center">
            <span className="text-white text-xs">♥</span>
          </div>
        </motion.div>
      </motion.div>

      {/* Sending text */}
      <motion.div
        className="mt-8"
        initial={{ opacity: 0 }}
        animate={stage >= 3 ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.5 }}
      >
        <motion.p
          className="text-lg font-heading text-[#4B4453] text-center"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          Sending...
        </motion.p>
      </motion.div>

      {/* Sparkle dots */}
      {stage >= 2 && (
        <>
          {Array.from({ length: 5 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-[#CDB4FF] rounded-full"
              initial={{ opacity: 0, scale: 0 }}
              animate={{
                opacity: [0, 1, 0],
                scale: [0, 1, 0],
                x: Math.cos((i / 5) * Math.PI * 2) * 40,
                y: Math.sin((i / 5) * Math.PI * 2) * 40 - 60,
              }}
              transition={{
                delay: i * 0.2,
                duration: 2,
                repeat: Infinity,
                repeatDelay: 1,
              }}
            />
          ))}
        </>
      )}
    </motion.div>
  );
}
