import React from "react";
import cn from "classnames";
import { selectCurrentKey } from "../../state/drumMachine/drumMachineSlice";
import { isPlayingSelector, togglePlayback } from "../../state/sequencer/SequencerSlice";
import { useAppDispatch, useAppSelector } from "../../state/store";
import styles from "./Transport.module.scss";

export const Transport = () => {
  const currentKey = useAppSelector(selectCurrentKey);
  const isPlaying = useAppSelector(isPlayingSelector);
  const dispatch = useAppDispatch();

  return (
    <div className={styles.transport}>
      <div className={styles.screen}>
        <div id="display" className={styles.display}>
          {currentKey}
        </div>
      </div>
      <button
        type="button"
        className={cn(styles.play, isPlaying && styles.playing)}
        onClick={() => dispatch(togglePlayback())}
      >
        {isPlaying ? "STOP" : "PLAY"}
      </button>
    </div>
  );
};
