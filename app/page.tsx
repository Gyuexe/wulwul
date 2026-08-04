"use client";

import { useState, useCallback, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import Background from "@/src/components/ui/Background";
import Landing from "@/src/components/scenes/Landing";
import FlowerBloom from "@/src/components/scenes/FlowerBloom";
import Welcome from "@/src/components/scenes/Welcome";
import TruthOrDare from "@/src/components/scenes/TruthOrDare";
import DareForm from "@/src/components/scenes/DareForm";
import Sending from "@/src/components/scenes/Sending";
import TruthReveal from "@/src/components/scenes/TruthReveal";
import Ending from "@/src/components/scenes/Ending";
import { playAmbient, stopAmbient } from "@/src/lib/audio";
import type { Scene } from "@/src/types";

export default function Home() {
  const [scene, setScene] = useState<Scene>("landing");
  const [impressionText, setImpressionText] = useState("");

  useEffect(() => {
    // Start ambient music on first user interaction
    const handleInteraction = () => {
      playAmbient();
      document.removeEventListener("click", handleInteraction);
      document.removeEventListener("touchstart", handleInteraction);
    };
    document.addEventListener("click", handleInteraction);
    document.addEventListener("touchstart", handleInteraction);

    return () => {
      stopAmbient();
      document.removeEventListener("click", handleInteraction);
      document.removeEventListener("touchstart", handleInteraction);
    };
  }, []);

  const goTo = useCallback((next: Scene) => {
    setScene(next);
  }, []);

  const handleDareComplete = useCallback((text: string) => {
    setImpressionText(text);
    setScene("sending");
  }, []);

  const handleReplay = useCallback(() => {
    setImpressionText("");
    setScene("landing");
    playAmbient();
  }, []);

  return (
    <main className="relative flex-1 flex flex-col items-center justify-center min-h-dvh w-full overflow-hidden">
      <Background />

      <div className="relative z-10 w-full">
        <AnimatePresence mode="wait">
          {scene === "landing" && (
            <Landing key="landing" onComplete={() => goTo("flower")} />
          )}
          {scene === "flower" && (
            <FlowerBloom key="flower" onComplete={() => goTo("welcome")} />
          )}
          {scene === "welcome" && (
            <Welcome key="welcome" onComplete={() => goTo("game")} />
          )}
          {scene === "game" && (
            <TruthOrDare key="game" onComplete={() => goTo("dare")} />
          )}
          {scene === "dare" && (
            <DareForm key="dare" onComplete={handleDareComplete} />
          )}
          {scene === "sending" && (
            <Sending
              key="sending"
              impressionText={impressionText}
              onComplete={() => goTo("truth")}
            />
          )}
          {scene === "truth" && (
            <TruthReveal key="truth" onComplete={() => goTo("ending")} />
          )}
          {scene === "ending" && (
            <Ending key="ending" onReplay={handleReplay} />
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
