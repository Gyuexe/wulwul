"use client";

import { useState, useEffect, useCallback } from "react";
import clsx from "clsx";

interface TypingTextProps {
  text: string;
  speed?: number;
  delay?: number;
  className?: string;
  onComplete?: () => void;
  as?: "h1" | "h2" | "h3" | "p" | "span";
}

export default function TypingText({
  text,
  speed = 60,
  delay = 0,
  className,
  onComplete,
  as: Tag = "p",
}: TypingTextProps) {
  const [displayedText, setDisplayedText] = useState("");
  const [isStarted, setIsStarted] = useState(false);
  const [showCursor, setShowCursor] = useState(true);

  // Start delay timer
  useEffect(() => {
    if (delay === 0) {
      setIsStarted(true);
      return;
    }
    const timer = setTimeout(() => setIsStarted(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  // Typing effect
  useEffect(() => {
    if (!isStarted) return;

    let index = 0;
    const interval = setInterval(() => {
      if (index < text.length) {
        setDisplayedText(text.slice(0, index + 1));
        index++;
      } else {
        clearInterval(interval);
        setShowCursor(false);
        onComplete?.();
      }
    }, speed);

    return () => clearInterval(interval);
  }, [isStarted, text, speed, onComplete]);

  // Cursor blink
  useEffect(() => {
    if (!showCursor) return;
    const blink = setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 530);
    return () => clearInterval(blink);
  }, [showCursor]);

  return (
    <Tag className={clsx("relative inline", className)}>
      {displayedText}
      {isStarted && displayedText.length < text.length && (
        <span
          className={clsx(
            "inline-block w-0.5 h-[1.1em] ml-0.5 align-middle transition-opacity",
            showCursor ? "opacity-100" : "opacity-0",
            "bg-[#A78BFA]"
          )}
        />
      )}
    </Tag>
  );
}
