"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { playSound } from "@/src/lib/audio";
import { Send, PenLine, Heart } from "lucide-react";

interface DareFormProps {
  onComplete: (text: string) => void;
}

const MIN_CHARS = 60;

export default function DareForm({ onComplete }: DareFormProps) {
  const [text, setText] = useState("");
  const [charCount, setCharCount] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const typingTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    setCharCount(text.length);
  }, [text]);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    setText(value);

    // Typing indicator
    setIsTyping(true);
    if (typingTimeout.current) clearTimeout(typingTimeout.current);
    typingTimeout.current = setTimeout(() => setIsTyping(false), 1500);
  }, []);

  const canSubmit = charCount >= MIN_CHARS;

  const handleSubmit = useCallback(() => {
    if (!canSubmit || isSubmitting) return;
    setIsSubmitting(true);
    playSound("click");
    setTimeout(() => {
      onComplete(text);
    }, 600);
  }, [canSubmit, isSubmitting, text, onComplete]);

  return (
    <motion.div
      className="relative flex flex-col items-center justify-center min-h-dvh w-full px-4 py-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, filter: "blur(10px)" }}
      transition={{ duration: 0.5, ease: [0.43, 0.13, 0.23, 0.96] }}
    >
      {/* Letter paper */}
      <motion.div
        className="w-full max-w-md bg-white rounded-2xl shadow-story p-6 sm:p-8 relative"
        initial={{ y: 40, opacity: 0, rotateX: 10 }}
        animate={{ y: 0, opacity: 1, rotateX: 0 }}
        transition={{ duration: 0.7, ease: [0.43, 0.13, 0.23, 0.96] }}
      >
        {/* Decorative top border */}
        <div className="absolute top-0 left-6 right-6 h-1 bg-gradient-to-r from-[#CDB4FF] via-[#FFD6E7] to-[#CDB4FF] rounded-full" />

        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-full bg-[#FFD6E7] flex items-center justify-center">
            <Heart className="w-5 h-5 text-[#CDB4FF] fill-[#CDB4FF]" />
          </div>
          <div>
            <h2 className="text-lg font-heading text-[#4B4453]">Dear Me,</h2>
            <p className="text-xs text-[#6B607A]">A little impression letter</p>
          </div>
        </div>

        {/* Textarea */}
        <div className="relative">
          <textarea
            ref={textareaRef}
            value={text}
            onChange={handleChange}
            placeholder="Tulis apa pun yang kamu rasakan atau impresimu terhadapku selama ini..."
            className="w-full h-40 sm:h-48 p-4 bg-[#FDFBFF] border-2 border-[#CDB4FF]/20 rounded-xl text-[#4B4453] font-body text-sm leading-relaxed resize-none focus:outline-none focus:border-[#CDB4FF] transition-colors placeholder:text-[#6B607A]/40"
            maxLength={2000}
          />

          {/* Typing indicator */}
          <AnimatePresence>
            {isTyping && (
              <motion.div
                className="absolute top-3 right-3 flex gap-1"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    className="w-1.5 h-1.5 bg-[#CDB4FF] rounded-full"
                    animate={{ y: [0, -4, 0] }}
                    transition={{
                      delay: i * 0.15,
                      duration: 0.6,
                      repeat: Infinity,
                    }}
                  />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Character count & progress */}
        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <PenLine className="w-3.5 h-3.5 text-[#CDB4FF]" />
            <span className={`text-xs font-mono ${charCount >= MIN_CHARS ? "text-[#A78BFA]" : "text-[#6B607A]"}`}>
              {charCount} / {MIN_CHARS}
            </span>
          </div>

          {/* Progress bar */}
          <div className="w-32 h-1.5 bg-[#CDB4FF]/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-[#CDB4FF] to-[#A78BFA] rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${Math.min((charCount / MIN_CHARS) * 100, 100)}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>

        {/* Submit button */}
        <motion.button
          className={`mt-6 w-full py-3 rounded-xl font-body font-semibold flex items-center justify-center gap-2 transition-all duration-200 ${
            canSubmit
              ? "bg-[#CDB4FF] text-white shadow-story cursor-pointer"
              : "bg-[#CDB4FF]/20 text-[#6B607A] cursor-not-allowed"
          }`}
          onClick={handleSubmit}
          whileHover={canSubmit ? { scale: 1.02 } : {}}
          whileTap={canSubmit ? { scale: 0.98 } : {}}
          disabled={!canSubmit || isSubmitting}
          animate={
            isSubmitting
              ? { scale: 0.95, opacity: 0.7 }
              : {}
          }
        >
          <Send className="w-4 h-4" />
          <span>{isSubmitting ? "Sending..." : "Kirim"}</span>
        </motion.button>

        {/* Hint when not ready */}
        {!canSubmit && charCount > 0 && (
          <p className="mt-2 text-xs text-center text-[#6B607A]/60">
            Tulis minimal {MIN_CHARS - charCount} karakter lagi ya ✦
          </p>
        )}
      </motion.div>
    </motion.div>
  );
}
