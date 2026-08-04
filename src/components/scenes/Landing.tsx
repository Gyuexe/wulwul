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
            <motion.button
              type="button"
              className="interactive relative cursor-pointer border-0 bg-transparent p-0 appearance-none z-10 pointer-events-auto"
              onClick={handleEnvelopeClick}
              onKeyDown={(event) => {
                if ((event.key === "Enter" || event.key === " ") && !isOpen) {
                  event.preventDefault();
                  handleEnvelopeClick();
                }
              }}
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
              aria-label="Buka amplop"
            >
              <div className="relative w-64 sm:w-72 h-44 sm:h-48">
                {/* Soft shadow */}
                <div className="absolute -bottom-3 left-3 w-full h-full rounded-[1.75rem] bg-[#8B7355]/15 blur-[10px]" />

                {/* Envelope body */}
                <motion.div
                  className="absolute inset-0 rounded-[1.75rem] border border-[#D8C6A5]/70 bg-[linear-gradient(135deg,#FFF9EE_0%,#F5E8D1_100%)] shadow-[4px_4px_0_#C8A97A]"
                  animate={isOpen ? { scaleY: 0.3, y: 20 } : {}}
                  transition={{ duration: 0.5, ease: [0.43, 0.13, 0.23, 0.96] }}
                >
                  <div className="absolute inset-x-4 top-4 h-px bg-[#D8C6A5]/70" />
                  <div className="absolute inset-x-4 bottom-4 h-px bg-[#D8C6A5]/70" />
                  <div className="absolute inset-y-4 left-4 w-px bg-[#D8C6A5]/60" />
                  <div className="absolute inset-y-4 right-4 w-px bg-[#D8C6A5]/60" />
                </motion.div>

                {/* Envelope flap */}
                <motion.div
                  className="absolute top-0 left-0 right-0 h-3/5 rounded-t-[1.75rem] origin-top overflow-hidden border-x border-t border-[#D8C6A5]/70 bg-[linear-gradient(180deg,#FFFDF8_0%,#EEDFCF_100%)]"
                  style={{
                    clipPath: "polygon(0 0, 50% 70%, 100% 0)",
                  }}
                  animate={isOpen ? { rotateX: 180, opacity: 0.3 } : {}}
                  transition={{ duration: 0.6, ease: [0.43, 0.13, 0.23, 0.96] }}
                >
                  <div className="absolute inset-0 opacity-40" style={{ backgroundImage: "linear-gradient(135deg, transparent 0%, rgba(200,169,122,0.18) 100%)" }} />
                </motion.div>

                {/* Wax seal */}
                <motion.div
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 z-10"
                  animate={isOpen ? { scale: 0, opacity: 0 } : {}}
                  transition={{ duration: 0.3 }}
                >
                  <div className="w-full h-full rounded-full border border-[#B78C5A]/20 bg-[linear-gradient(135deg,#C8A97A_0%,#A8794A_100%)] shadow-[0_4px_10px_rgba(167,121,74,0.2)] flex items-center justify-center">
                    <span className="text-white text-[11px] font-bold tracking-[0.2em]">✿</span>
                  </div>
                </motion.div>

                {/* Letter inside the envelope */}
                <motion.div
                  className="absolute inset-x-6 bottom-6 rounded-[1.25rem] border border-[#D8C6A5]/70 bg-[#FFFDF8] shadow-[2px_2px_0_#E5D0B5] overflow-hidden"
                  initial={{ opacity: 0, y: 24, scale: 0.96 }}
                  animate={isOpen ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 24, scale: 0.96 }}
                  transition={{ duration: 0.45, delay: isOpen ? 0.2 : 0, ease: [0.43, 0.13, 0.23, 0.96] }}
                >
                  <div className="p-4 sm:p-5">
                    {showText ? (
                      <TypingText
                        text="Before we begin..."
                        speed={70}
                        className="text-base sm:text-lg font-heading italic text-[#4B4453]"
                        onComplete={handleTypingComplete}
                      />
                    ) : (
                      <div className="space-y-2">
                        <div className="w-3/4 h-1 bg-[#D8C6A5]/70 rounded-full" />
                        <div className="w-1/2 h-1 bg-[#E4D1B6]/80 rounded-full" />
                        <div className="w-2/3 h-1 bg-[#E4D1B6]/80 rounded-full" />
                      </div>
                    )}
                  </div>
                </motion.div>
              </div>
            </motion.button>

            {/* "Open the letter." text */}
            {!isOpen && (
              <motion.p
                className="mt-8 text-[#7A6652] text-sm tracking-[0.25em] font-body"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.6 }}
              >
                Open the letter
              </motion.p>
            )}


          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
