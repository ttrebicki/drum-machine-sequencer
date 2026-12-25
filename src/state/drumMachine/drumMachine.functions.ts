import type { SoundName } from "../../sounds";

const reportPlayError = (error: unknown) => {
  // Retriggering a sample that is still loading aborts the earlier play().
  if (error instanceof DOMException && error.name === "AbortError") return;
  console.error(error);
};

const playSound = (elemAudio: HTMLAudioElement) => {
  elemAudio.pause();
  elemAudio.currentTime = 0;
  elemAudio.play().catch(reportPlayError);
};

const rotatePad = (elemPad: HTMLElement) => {
  elemPad.style.background = "#f55";
  elemPad.style.transform = "rotate3d(1,1,1,180deg)";

  setTimeout(() => {
    elemPad.style.background = "";
    elemPad.style.transform = "rotate3d(1,1,1,720deg)";
  }, 100);
};

export const playPad = (sound: SoundName) => {
  const elemAudio = document.getElementById(sound);
  const elemPad = document.getElementById("drum-pad-" + sound);

  if (elemPad && elemAudio instanceof HTMLAudioElement) {
    playSound(elemAudio);
    rotatePad(elemPad);
  }
};
