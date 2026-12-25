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
    <button
      type="button"
      id={"drum-pad-" + name}
      className={"drum-pad " + styles.pad}
      onClick={() => dispatch(hit(name))}
    >
      <span className={styles.name}>{name}</span>
      <span className={styles.key}>{key}</span>
      <audio className="clip" id={name} src={sample}></audio>
    </button>
  );
};
