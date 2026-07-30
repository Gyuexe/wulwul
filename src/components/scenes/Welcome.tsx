"use client";

import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import TypingText from "../ui/TypingText";
import { playSound } from "@/src/lib/audio";

interface WelcomeProps {
  onComplete: () => void;
}

const MESSAGES = [
  "Halo.",
  "Terima kasih sudah membuka ini.",
  "Aku punya permainan kecil.",
  "Main sebentar ya.",
];

export default function Welcome({ onComplete }: WelcomeProps) {
  const [currentMsg, setCurrentMsg] = useState(0);
  const [showButton, setShowButton] = useState(false);
  const [allDone, setAllDone] = useState(false);

  const handleMsgComplete = useCallback(() => {
    if (currentMsg < MESSAGES.length - 1) {
      setTimeout(() => setCurrentMsg((prev) => prev + 1), 500);
    } else {
      setAllDone(true);
      setTimeout(() => setShowButton(true), 400);
    }
  }, [currentMsg]);

  const handleContinue = useCallback(() => {
    playSound("click");
    onComplete();
  }, [onComplete]);

  return (
    <motion.div
      className="relative flex flex-col items-center justify-center min-h-dvh w-full px-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.5, ease: [0.43, 0.13, 0.23, 0.96] }}
    >
      {/* Avatar character */}
      <motion.div
        className="mb-10"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <motion.div
          className="w-28 h-28 rounded-full bg-[#FFF8FC] shadow-story flex items-center justify-center overflow-hidden"
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg viewBox="0 0 100 100" className="w-20 h-20">
            {/* Face */}
            <circle cx="50" cy="50" r="45" fill="#FFD6E7" />
            {/* Eyes */}
            <circle cx="38" cy="42" r="4" fill="#4B4453" />
            <circle cx="62" cy="42" r="4" fill="#4B4453" />
            {/* Blush */}
            <ellipse cx="30" cy="52" rx="8" ry="5" fill="#FFD6E7" opacity="0.6" />
            <ellipse cx="70" cy="52" rx="8" ry="5" fill="#FFD6E7" opacity="0.6" />
            {/* Smile */}
            <path d="M40 60 Q50 70 60 60" stroke="#4B4453" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            {/* Hair */}
            <path
              d="M10 45 Q20 15 50 10 Q80 15 90 45"
              fill="#CDB4FF"
              stroke="#B89BFF"
              strokeWidth="1"
            />
            <path d="M15 45 Q25 30 50 28 Q75 30 85 45" fill="#B89BFF" opacity="0.5" />
          </svg>
        </motion.div>
      </motion.div>

      {/* Messages */}
      <div className="min-h-[120px] flex flex-col items-center text-center">
        {!allDone && (
          <motion.div
            key={currentMsg}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="px-6 py-4 bg-white/70 backdrop-blur-sm rounded-2xl shadow-story-pink max-w-sm"
          >
            <TypingText
              text={MESSAGES[currentMsg]}
              speed={50}
              className="text-lg sm:text-xl font-body text-[#4B4453] leading-relaxed"
              onComplete={handleMsgComplete}
            />
          </motion.div>
        )}
      </div>

      {/* Continue button */}
      {showButton && (
        <motion.button
          className="mt-8 px-8 py-3 bg-[#CDB4FF] text-white font-body font-semibold rounded-2xl shadow-story transition-all duration-200"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.05, boxShadow: "0 0 24px rgba(205, 180, 255, 0.5)" }}
          whileTap={{ scale: 0.97 }}
          onClick={handleContinue}
        >
          Continue ✦
        </motion.button>
      )}
    </motion.div>
  );
}
