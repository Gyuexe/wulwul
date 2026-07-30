"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import TypingText from "../ui/TypingText";
import { playSound } from "@/src/lib/audio";

interface LandingProps {
  onComplete: () => void;
}

export default function Landing({ onComplete }: LandingProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [showText, setShowText] = useState(false);
  const [letterExited, setLetterExited] = useState(false);

  const handleEnvelopeClick = useCallback(() => {
    if (isOpen) return;
    setIsOpen(true);
    playSound("envelope");
    setTimeout(() => {
      setShowText(true);
    }, 300);
  }, [isOpen]);

  const handleTypingComplete = useCallback(() => {
    setTimeout(() => {
      setLetterExited(true);
      setTimeout(() => {
        onComplete();
      }, 500);
    }, 1000);
  }, [onComplete]);

  return (
    <motion.div
      className="relative flex flex-col items-center justify-center min-h-dvh w-full px-4"
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.6, ease: [0.43, 0.13, 0.23, 0.96] }}
    >
      {/* Decorative elements */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 w-32 h-32 opacity-5">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <circle cx="50" cy="50" r="40" fill="#CDB4FF" />
          <circle cx="40" cy="40" r="15" fill="#B89BFF" opacity="0.6" />
          <circle cx="60" cy="40" r="15" fill="#B89BFF" opacity="0.6" />
          <circle cx="35" cy="55" r="12" fill="#B89BFF" opacity="0.5" />
          <circle cx="65" cy="55" r="12" fill="#B89BFF" opacity="0.5" />
          <circle cx="50" cy="60" r="10" fill="#B89BFF" opacity="0.5" />
        </svg>
      </div>

      <AnimatePresence mode="wait">
        {!letterExited && (
          <motion.div
            className="flex flex-col items-center"
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.8 }}
          >
            {/* Envelope */}
            <motion.div
              className="interactive relative cursor-pointer"
              onClick={handleEnvelopeClick}
              whileHover={!isOpen ? { scale: 1.03, y: -4 } : {}}
              whileTap={!isOpen ? { scale: 0.98 } : {}}
              animate={
                !isOpen
                  ? {
                      y: [0, -6, 0],
                      rotate: [0, 1, -1, 0],
                    }
                  : {}
              }
              transition={
                !isOpen
                  ? {
                      y: { duration: 3, repeat: Infinity, ease: "easeInOut" },
                      rotate: { duration: 4, repeat: Infinity, ease: "easeInOut" },
                    }
                  : {}
              }
            >
              <div className="relative w-64 sm:w-72 h-44 sm:h-48">
                {/* Shadow */}
                <div className="absolute -bottom-2 left-2 w-full h-full rounded-2xl bg-[#B89BFF]/20 blur-sm" />

                {/* Envelope body */}
                <motion.div
                  className="absolute inset-0 bg-[#FFF8FC] rounded-2xl shadow-story"
                  animate={isOpen ? { scaleY: 0.3, y: 20 } : {}}
                  transition={{ duration: 0.5, ease: [0.43, 0.13, 0.23, 0.96] }}
                >
                  {/* Envelope decoration lines */}
                  <div className="absolute top-0 left-4 right-4 h-1 bg-[#CDB4FF]/30 rounded-full" />
                  <div className="absolute bottom-0 left-4 right-4 h-1 bg-[#CDB4FF]/30 rounded-full" />
                </motion.div>

                {/* Envelope flap */}
                <motion.div
                  className="absolute top-0 left-0 right-0 h-3/5 bg-[#FDFBFF] rounded-t-2xl shadow-story origin-top overflow-hidden"
                  style={{
                    clipPath: "polygon(0 0, 50% 65%, 100% 0)",
                  }}
                  animate={
                    isOpen
                      ? { rotateX: 180, opacity: 0.3 }
                      : {}
                  }
                  transition={{ duration: 0.6, ease: [0.43, 0.13, 0.23, 0.96] }}
                >
                  {/* Decorative triangles */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 border-2 border-[#CDB4FF]/20 rounded-full" />
                  </div>
                </motion.div>

                {/* Wax seal */}
                <motion.div
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 z-10"
                  animate={isOpen ? { scale: 0, opacity: 0 } : {}}
                  transition={{ duration: 0.3 }}
                >
                  <div className="w-full h-full bg-[#CDB4FF] rounded-full shadow-story flex items-center justify-center">
                    <span className="text-white text-xs font-bold">♥</span>
                  </div>
                </motion.div>

                {/* Letter peeking out */}
                <motion.div
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[85%] h-24 bg-white rounded-lg shadow-story-pink"
                  initial={{ y: 20, opacity: 0.5 }}
                  animate={
                    isOpen
                      ? { y: -120, opacity: 1, scale: 1.05 }
                      : { y: 10, opacity: 0.7 }
                  }
                  transition={{ duration: 0.8, delay: isOpen ? 0.2 : 0, ease: [0.43, 0.13, 0.23, 0.96] }}
                >
                  <div className="p-4">
                    <div className="w-3/4 h-1 bg-[#CDB4FF]/30 rounded-full mb-2" />
                    <div className="w-1/2 h-1 bg-[#CDB4FF]/20 rounded-full mb-2" />
                    <div className="w-2/3 h-1 bg-[#CDB4FF]/20 rounded-full" />
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* "Open the letter." text */}
            {!isOpen && (
              <motion.p
                className="mt-8 text-[#6B607A] text-sm tracking-wider font-body"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.6 }}
              >
                ✦ Open the letter ✦
              </motion.p>
            )}

            {/* Typing text after opening */}
            <AnimatePresence>
              {showText && (
                <motion.div
                  className="mt-8 p-6 bg-white/80 backdrop-blur-sm rounded-2xl shadow-story max-w-xs"
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5, ease: [0.43, 0.13, 0.23, 0.96] }}
                >
                  <TypingText
                    text="Before we begin..."
                    speed={70}
                    className="text-xl font-heading italic text-[#4B4453]"
                    onComplete={handleTypingComplete}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
