import React from "react";
import { SOUNDS } from "../../sounds";
import { DrumPad } from "./DrumPad";
import styles from "./drumMachine.module.scss";

export const DrumMachine = () => (
  <section id="drum-machine" className={styles.pads} aria-label="Drum Machine">
    {SOUNDS.map((sound) => (
      <DrumPad key={sound.name} sound={sound} />
    ))}
  </section>
);
