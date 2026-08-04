"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { playSound } from "@/src/lib/audio";
import { Play, Pause, Volume2 } from "lucide-react";

interface TruthRevealProps {
  onComplete: () => void;
}

export default function TruthReveal({ onComplete }: TruthRevealProps) {
  const [isOpened, setIsOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [voiceEnded, setVoiceEnded] = useState(false);

  const handleOpenEnvelope = useCallback(() => {
    if (isOpened) return;
    setIsOpened(true);
    playSound("envelope");
  }, [isOpened]);

  const handlePlayVoice = useCallback(() => {
    if (isPlaying) return;
    setIsPlaying(true);
    playSound("click");

    // Simulate voice recording playback (5 seconds)
    setTimeout(() => {
      setIsPlaying(false);
      setVoiceEnded(true);
      setTimeout(() => {
        onComplete();
      }, 3000);
    }, 5000);
  }, [isPlaying, onComplete]);

  return (
    <motion.div
      className="relative flex flex-col items-center justify-center min-h-dvh w-full px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, filter: "blur(10px)" }}
      transition={{ duration: 0.5 }}
    >
      {/* Darker overlay for truth scene */}
      <motion.div
        className="absolute inset-0 bg-[#F3EEFF]/80"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      />

      <AnimatePresence mode="wait">
        {!isOpened && (
          <motion.div
            key="closed-envelope"
            className="relative z-10 flex flex-col items-center"
            exit={{ opacity: 0, scale: 0.8 }}
          >
            <motion.p
              className="text-sm text-[#6B607A] mb-6 tracking-wider font-body"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              For You ✦
            </motion.p>

            <motion.div
              className="interactive relative cursor-pointer"
              onClick={handleOpenEnvelope}
              whileHover={{ scale: 1.05, y: -4 }}
              whileTap={{ scale: 0.97 }}
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="relative w-56 h-36 sm:w-64 sm:h-40">
                <div className="absolute inset-0 bg-gradient-to-br from-[#CDB4FF] to-[#B89BFF] rounded-2xl shadow-story opacity-80" />
                <div className="absolute inset-0 bg-white/10 rounded-2xl backdrop-blur-sm" />

                {/* Flap */}
                <div
                  className="absolute top-0 left-0 right-0 h-3/5 bg-white/20 rounded-t-2xl"
                  style={{ clipPath: "polygon(0 0, 50% 65%, 100% 0)" }}
                />

                {/* Seal */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center shadow-story-pink">
                  <span className="text-[#CDB4FF] text-sm font-bold">♥</span>
                </div>

                <div className="absolute bottom-3 left-1/2 -translate-x-1/2">
                  <span className="text-white/70 text-xs tracking-widest font-body">For You</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}

        {isOpened && (
          <motion.div
            key="opened-content"
            className="relative z-10 flex flex-col items-center gap-6 w-full max-w-md"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.43, 0.13, 0.23, 0.96] }}
          >
            {/* Letter content */}
            <motion.div
              className="w-full bg-white/90 backdrop-blur-sm rounded-2xl shadow-story p-6 sm:p-8"
              initial={{ rotateX: 90, opacity: 0 }}
              animate={{ rotateX: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.43, 0.13, 0.23, 0.96] }}
            >
              <motion.p
                className="text-lg font-heading italic text-[#4B4453] text-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                This is my truth.
              </motion.p>

              <motion.div
                className="mt-4 w-12 h-0.5 bg-[#CDB4FF] mx-auto rounded-full"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 1.2, duration: 0.5 }}
              />
            </motion.div>

            {/* Listen button / Voice player */}
            <motion.div
              className="w-full"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
            >
              {!isPlaying && !voiceEnded && (
                <motion.button
                  className="w-full py-4 bg-[#CDB4FF] text-white font-body font-semibold rounded-2xl shadow-story flex items-center justify-center gap-3"
                  onClick={handlePlayVoice}
                  whileHover={{ scale: 1.02, boxShadow: "0 0 20px rgba(205, 180, 255, 0.4)" }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Play className="w-5 h-5 fill-white" />
                  <span>Listen</span>
                </motion.button>
              )}

              {isPlaying && (
                <motion.div
                  className="w-full bg-white/90 backdrop-blur-sm rounded-2xl shadow-story p-6"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-full bg-[#CDB4FF] flex items-center justify-center">
                      <Volume2 className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-body text-[#4B4453] font-semibold">Voice Message</p>
                      <p className="text-xs text-[#6B607A]">Playing...</p>
                    </div>
                  </div>

                  {/* Waveform animation */}
                  <div className="flex items-end justify-center gap-1 h-12">
                    {Array.from({ length: 16 }).map((_, i) => (
                      <motion.div
                        key={i}
                        className="w-1.5 bg-[#CDB4FF] rounded-full"
                        animate={{
                          height: [
                            `${8 + Math.sin(i * 0.5) * 4}px`,
                            `${24 + Math.cos(i * 0.8) * 8}px`,
                            `${12 + Math.sin(i * 0.3) * 6}px`,
                            `${8 + Math.cos(i * 0.5) * 4}px`,
                          ],
                        }}
                        transition={{
                          duration: 1.2,
                          repeat: Infinity,
                          delay: i * 0.08,
                          ease: "easeInOut",
                        }}
                      />
                    ))}
                  </div>
                </motion.div>
              )}

              {voiceEnded && (
                <motion.p
                  className="text-center text-[#6B607A] text-sm font-body"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8 }}
                >
                  ...
                </motion.p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating petals during voice playback */}
      {isOpened && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {Array.from({ length: 8 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute"
              initial={{ opacity: 0, top: "-10%", rotate: 0 }}
              animate={{
                opacity: [0, 0.6, 0],
                top: ["-10%", "110%"],
                left: [`${20 + i * 10}%`, `${15 + i * 10}%`],
                rotate: [0, 360],
              }}
              transition={{
                duration: 8 + i * 2,
                delay: i * 0.5,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              <svg width="16" height="16" viewBox="0 0 16 16">
                <ellipse cx="8" cy="8" rx="7" ry="5" fill="#CDB4FF" opacity="0.5" />
                <ellipse cx="8" cy="8" rx="4" ry="7" fill="#B89BFF" opacity="0.3" />
              </svg>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
}
