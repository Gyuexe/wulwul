"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { RotateCcw } from "lucide-react";

interface EndingProps {
  onReplay: () => void;
}

export default function Ending({ onReplay }: EndingProps) {
  const [showText, setShowText] = useState(false);
  const [showButton, setShowButton] = useState(false);
  const [showFlower, setShowFlower] = useState(false);

  useEffect(() => {
    const timers = [
      setTimeout(() => setShowText(true), 2000),
      setTimeout(() => setShowFlower(true), 3500),
      setTimeout(() => setShowButton(true), 5000),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <motion.div
      className="relative flex flex-col items-center justify-center min-h-dvh w-full px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.5, ease: "easeInOut" }}
    >
      {/* Brighter background transition */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-b from-[#FDFBFF] to-[#FFF8FC]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
      />

      {/* Falling petals */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 15 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${5 + Math.random() * 90}%`,
              top: "-10%",
            }}
            animate={{
              y: ["-10vh", "110vh"],
              x: [0, (Math.random() - 0.5) * 60],
              rotate: [0, Math.random() * 720],
              opacity: [0, 0.7, 0],
              scale: [1, 0.8, 0.4],
            }}
            transition={{
              duration: 6 + Math.random() * 8,
              delay: i * 0.6 + Math.random() * 2,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <svg width="14" height="14" viewBox="0 0 14 14">
              <ellipse cx="7" cy="7" rx="6" ry="4" fill="#CDB4FF" opacity="0.6" />
              <ellipse cx="7" cy="7" rx="3.5" ry="6" fill="#B89BFF" opacity="0.4" />
            </svg>
          </motion.div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center gap-6">
        {/* Thank you text */}
        {showText && (
          <motion.div
            className="flex flex-col items-center gap-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.43, 0.13, 0.23, 0.96] }}
          >
            <motion.p
              className="text-xl sm:text-2xl font-heading italic text-[#4B4453]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              Thank you for staying
            </motion.p>
            <motion.p
              className="text-lg sm:text-xl font-heading text-[#4B4453]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.8 }}
            >
              until the end.
            </motion.p>
          </motion.div>
        )}

        {/* Flower emoji */}
        {showFlower && (
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
          >
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="text-5xl"
            >
              🌸
            </motion.div>
          </motion.div>
        )}

        {/* Replay button */}
        {showButton && (
          <motion.button
            className="mt-4 px-6 py-3 bg-white text-[#4B4453] font-body font-semibold rounded-2xl shadow-story flex items-center gap-2 group"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            whileHover={{ scale: 1.05, backgroundColor: "#FDFBFF" }}
            whileTap={{ scale: 0.97 }}
            onClick={onReplay}
          >
            <RotateCcw className="w-4 h-4 text-[#CDB4FF] group-hover:rotate-[-90deg] transition-transform duration-500" />
            <span>Replay</span>
          </motion.button>
        )}

        {/* Subtitle */}
        {showButton && (
          <motion.p
            className="text-xs text-[#6B607A]/60 mt-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            Experience the story again
          </motion.p>
        )}
      </div>
    </motion.div>
  );
}
