export type Scene =
  | "landing"
  | "flower"
  | "welcome"
  | "game"
  | "dare"
  | "sending"
  | "truth"
  | "ending";

export interface Impression {
  text: string;
  timestamp: number;
}

export type AudioType = "envelope" | "flower" | "click" | "wind" | "petal" | "ambient" | "swoosh";
