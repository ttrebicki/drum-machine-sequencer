import React from "react";
import type { Sound } from "../../sounds";
import { hit } from "../../state/drumMachine/drumMachineSlice";
import { useAppDispatch } from "../../state/store";
import styles from "./drumMachine.module.scss";

interface DrumPadProps {
  sound: Sound;
}

export const DrumPad = ({ sound: { name, key, sample } }: DrumPadProps) => {
  const dispatch = useAppDispatch();

  return (
    <div
      id={"drum-pad-" + name}
      className={"col-4 drum-pad " + styles.drum_pad}
      onClick={() => dispatch(hit(name))}
    >
      <div className={styles.drum_pad_label}>{name}</div>
      <div className={styles.drum_pad_key}>{key}</div>
      <audio className="clip" id={name} src={sample}></audio>
    </div>
  );
};
