import React from "react";
import { Sound, SOUNDS } from "../../sounds";
import { selectCurrentKey } from "../../state/drumMachine/drumMachineSlice";
import { useAppSelector } from "../../state/store";
import { Sequencer } from "../sequencer/Sequencer";
import { DrumPad } from "./DrumPad";
import styles from "./drumMachine.module.scss";

const PADS_PER_ROW = 3;

const PAD_ROWS: Sound[][] = Array.from(
  { length: Math.ceil(SOUNDS.length / PADS_PER_ROW) },
  (_, row) => SOUNDS.slice(row * PADS_PER_ROW, (row + 1) * PADS_PER_ROW),
);

export const DrumMachine = () => {
  const currentKey = useAppSelector(selectCurrentKey);

  return (
    <>
      <div id="drum-machine" className={styles.drum_machine}>
        <div className="row">
          <div id="display" className={"col-12 " + styles.display}>
            {currentKey}
          </div>
        </div>
        {PAD_ROWS.map((row) => (
          <div key={row[0].name} className="row">
            {row.map((sound) => (
              <DrumPad key={sound.name} sound={sound} />
            ))}
          </div>
        ))}
      </div>
      <Sequencer />
    </>
  );
};
