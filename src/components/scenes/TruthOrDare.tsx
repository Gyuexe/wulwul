"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { playSound } from "@/src/lib/audio";
import { Sparkles } from "lucide-react";

interface TruthOrDareProps {
  onComplete: () => void;
}

export default function TruthOrDare({ onComplete }: TruthOrDareProps) {
  const [showCards, setShowCards] = useState(true);
  const [showingJoke, setShowingJoke] = useState(false);

  const handleTruth = useCallback(() => {
    playSound("click");
    setShowCards(false);
    setShowingJoke(true);
  }, []);

  const handleDare = useCallback(() => {
    playSound("click");
    onComplete();
  }, [onComplete]);

  return (
    <motion.div
      className="relative flex flex-col items-center justify-center min-h-dvh w-full px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.5, ease: [0.43, 0.13, 0.23, 0.96] }}
    >
      <AnimatePresence mode="wait">
        {showCards && (
          <motion.div
            key="cards"
            className="flex flex-col items-center gap-8"
            exit={{ opacity: 0, rotateY: -90, scale: 0.9 }}
            transition={{ duration: 0.6 }}
          >
            <motion.p
              className="text-2xl sm:text-3xl font-heading text-[#4B4453]"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              Truth
              <span className="mx-3 text-[#CDB4FF] text-lg font-body">or</span>
              Dare
            </motion.p>

            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
              {/* Truth Card */}
              <motion.button
                className="w-40 h-48 sm:w-44 sm:h-52 bg-white rounded-2xl shadow-story flex flex-col items-center justify-center gap-2 overflow-hidden group"
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                whileHover={{ scale: 1.05, y: -4 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleTruth}
              >
                <div className="w-12 h-12 rounded-full bg-[#FFD6E7] flex items-center justify-center group-hover:scale-110 transition-transform">
                  <span className="text-2xl">🌸</span>
                </div>
                <span className="text-lg font-heading text-[#4B4453]">Truth</span>
                <span className="text-xs text-[#6B607A]">Berani jujur?</span>
              </motion.button>

              {/* Dare Card */}
              <motion.button
                className="w-40 h-48 sm:w-44 sm:h-52 bg-white rounded-2xl shadow-story flex flex-col items-center justify-center gap-2 overflow-hidden group"
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                whileHover={{ scale: 1.05, y: -4 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleDare}
              >
                <div className="w-12 h-12 rounded-full bg-[#CDB4FF] flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <span className="text-lg font-heading text-[#4B4453]">Dare</span>
                <span className="text-xs text-[#6B607A]">Berani tantangan?</span>
              </motion.button>
            </div>
          </motion.div>
        )}

        {showingJoke && (
          <motion.div
            key="joke"
            className="flex flex-col items-center gap-6 text-center px-4"
            initial={{ opacity: 0, scale: 0.8, rotateY: 90 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 0.6, ease: [0.43, 0.13, 0.23, 0.96] }}
          >
            <motion.div
              className="text-4xl"
              animate={{ rotate: [0, -10, 10, -10, 0] }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              🤭
            </motion.div>

            <motion.p
              className="text-lg font-body text-[#4B4453]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              Hmm...
            </motion.p>

            <motion.p
              className="text-base font-body text-[#6B607A] max-w-xs"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
            >
              Truth isn't available yet.
            </motion.p>

            <motion.p
              className="text-sm font-body text-[#CDB4FF]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2 }}
            >
              Let's do Dare first. ✦
            </motion.p>

            {/* Card flipping animation */}
            <motion.div
              className="w-32 h-40 bg-white rounded-2xl shadow-story flex items-center justify-center mt-4"
              initial={{ rotateY: 0, x: 0 }}
              animate={{ rotateY: [0, 180, 360], x: [0, 20, 0] }}
              transition={{ delay: 2.3, duration: 1, ease: [0.43, 0.13, 0.23, 0.96] }}
              onAnimationComplete={() => {
                setTimeout(() => {
                  onComplete();
                }, 600);
              }}
            >
              <motion.div
                className="text-center"
                initial={{ opacity: 1 }}
                animate={{ opacity: [1, 0, 0, 1] }}
                transition={{ delay: 2.3, duration: 1, times: [0, 0.3, 0.7, 1] }}
              >
                <span className="text-[#FFD6E7] text-3xl font-heading">🌸</span>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
