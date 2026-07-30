import { Howl } from "howler";

const audioCache = new Map<string, Howl>();

// Since we don't have actual audio files, we'll use the Web Audio API to generate synthetic sounds
function createSyntheticSound(type: "envelope" | "flower" | "click" | "wind" | "petal" | "swoosh"): Howl {
  const ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();

  const sampleRate = ctx.sampleRate;
  const duration = type === "flower" ? 2.0 : type === "wind" ? 3.0 : type === "envelope" ? 1.0 : 0.5;
  const length = Math.floor(sampleRate * duration);
  const buffer = ctx.createBuffer(1, length, sampleRate);
  const data = buffer.getChannelData(0);

  for (let i = 0; i < length; i++) {
    const t = i / sampleRate;
    const envelope = Math.exp(-t * (type === "flower" ? 1.5 : type === "wind" ? 0.5 : 3));

    switch (type) {
      case "envelope":
        // Paper rustle - noise burst with quick decay
        data[i] = (Math.random() * 2 - 1) * envelope * 0.3;
        break;
      case "flower":
        // Gentle rising chime
        data[i] = Math.sin(2 * Math.PI * 800 * t * (1 + t * 0.5)) * envelope * 0.15;
        break;
      case "click":
        // Short click
        data[i] = Math.sin(2 * Math.PI * 1200 * t) * Math.exp(-t * 20) * 0.2;
        break;
      case "wind":
        // Soft wind
        data[i] = (Math.sin(2 * Math.PI * 200 * t + Math.sin(2 * Math.PI * 0.5 * t) * 0.3) * 0.5 + Math.random() * 0.5) * envelope * 0.1;
        break;
      case "petal":
        // Light sparkle
        data[i] = Math.sin(2 * Math.PI * 2000 * t * (1 - t * 0.3)) * envelope * 0.08;
        break;
      case "swoosh":
        // Swoosh transition
        data[i] = (Math.sin(2 * Math.PI * (400 + t * 600) * t) * 0.5 + Math.random() * 0.5) * envelope * 0.15;
        break;
    }
  }

  // Convert AudioBuffer to WAV blob, then to data URL for Howler
  const wavBlob = audioBufferToWav(buffer);
  const url = URL.createObjectURL(wavBlob);

  return new Howl({
    src: [url],
    format: ["wav"],
    volume: 0.3,
  });
}

function audioBufferToWav(buffer: AudioBuffer): Blob {
  const numChannels = buffer.numberOfChannels;
  const sampleRate = buffer.sampleRate;
  const format = 1; // PCM
  const bitsPerSample = 16;
  const data = buffer.getChannelData(0);
  const dataLength = data.length * (bitsPerSample / 8);
  const headerLength = 44;
  const totalLength = headerLength + dataLength;
  const arrayBuffer = new ArrayBuffer(totalLength);
  const view = new DataView(arrayBuffer);

  // WAV header
  writeString(view, 0, "RIFF");
  view.setUint32(4, totalLength - 8, true);
  writeString(view, 8, "WAVE");
  writeString(view, 12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, format, true);
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * numChannels * (bitsPerSample / 8), true);
  view.setUint16(32, numChannels * (bitsPerSample / 8), true);
  view.setUint16(34, bitsPerSample, true);
  writeString(view, 36, "data");
  view.setUint32(40, dataLength, true);

  let offset = 44;
  for (let i = 0; i < data.length; i++) {
    const sample = Math.max(-1, Math.min(1, data[i]));
    view.setInt16(offset, sample < 0 ? sample * 0x8000 : sample * 0x7FFF, true);
    offset += 2;
  }

  return new Blob([arrayBuffer], { type: "audio/wav" });
}

function writeString(view: DataView, offset: number, str: string) {
  for (let i = 0; i < str.length; i++) {
    view.setUint8(offset + i, str.charCodeAt(i));
  }
}

export function playSound(type: "envelope" | "flower" | "click" | "wind" | "petal" | "swoosh") {
  const key = type;
  if (!audioCache.has(key)) {
    audioCache.set(key, createSyntheticSound(type));
  }
  const sound = audioCache.get(key)!;
  sound.play();
}

export function playAmbient() {
  if (!audioCache.has("ambient")) {
    // Create a soft ambient pad
    const ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    const sampleRate = ctx.sampleRate;
    const duration = 10;
    const length = Math.floor(sampleRate * duration);
    const buffer = ctx.createBuffer(1, length, sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < length; i++) {
      const t = i / sampleRate;
      data[i] = (
        Math.sin(2 * Math.PI * 261.63 * t) * 0.08 +
        Math.sin(2 * Math.PI * 329.63 * t) * 0.06 +
        Math.sin(2 * Math.PI * 392 * t) * 0.04
      ) * (1 - Math.exp(-t * 2)) * Math.exp(-t * 0.1);
    }

    const wavBlob = audioBufferToWav(buffer);
    const url = URL.createObjectURL(wavBlob);
    const howl = new Howl({
      src: [url],
      format: ["wav"],
      volume: 0.15,
      loop: true,
    });
    audioCache.set("ambient", howl);
  }
  const ambient = audioCache.get("ambient")!;
  if (!ambient.playing()) {
    ambient.play();
  }
}

export function stopAmbient() {
  const ambient = audioCache.get("ambient");
  if (ambient) {
    ambient.fade(0.15, 0, 2000);
    setTimeout(() => ambient.stop(), 2000);
  }
}
