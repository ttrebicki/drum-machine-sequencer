import { SEQUENCER_SOUNDS } from "../../sounds";
import { playPad } from "../drumMachine/drumMachine.functions";
import type { Step } from "./SequencerSlice";

// Global timer reference to ensure only one sequencer runs at a time
let globalSequencerTimer: ReturnType<typeof setTimeout> | null = null;

const animateTheStepMarker = (elemStep: HTMLElement) => {
  elemStep.style.background = "#fff";
  elemStep.style.boxShadow = "0 0 16px 4px #f55";

  setTimeout(() => {
    elemStep.style.background = "transparent";
    elemStep.style.boxShadow = "none";
  }, 100);
};

export const stopSequencer = () => {
  if (globalSequencerTimer !== null) {
    clearTimeout(globalSequencerTimer);
    globalSequencerTimer = null;
  }
};

// Reads the pattern again at every step, so edits made during playback are heard at once.
export const playAllSteps = (getMeasure: () => readonly Step[], bpm: number) => {
  // Stop any existing sequencer session first
  stopSequencer();

  const tempo = (1000 * 60) / bpm / 4;

  const playStepByStep = (index = 0) => {
    const measure = getMeasure();
    const sounds = SEQUENCER_SOUNDS.filter((sound) => measure[index][sound]);

    sounds.forEach((sound) => {
      const elemStep = document.getElementById("step-" + index);
      if (elemStep) {
        playPad(sound);
        animateTheStepMarker(elemStep);
      }
    });

    const nextIndex = (index + 1) % measure.length;
    globalSequencerTimer = setTimeout(() => {
      playStepByStep(nextIndex);
    }, tempo);
  };

  playStepByStep();
};
