import React from "react";

import cn from "classnames";

import {
  togglePlayback,
  sequenceSelector,
  isPlayingSelector,
  toggleHit,
  Step,
} from "../../state/sequencer/SequencerSlice";
import { SEQUENCER_SOUNDS, SoundName } from "../../sounds";
import { useAppDispatch, useAppSelector } from "../../state/store";
import styles from "./Sequencer.module.scss";
import { Button, IconButton } from "@mui/material";
import AdbIcon from "@mui/icons-material/Adb";

export const Sequencer = () => {
  const sequenceFromState = useAppSelector(sequenceSelector);
  const isPlaying = useAppSelector(isPlayingSelector);

  const dispatch = useAppDispatch();
  const toggleSound = (sound: SoundName, step: number) => {
    dispatch(toggleHit({ sound, step }));
  };

  const handleTogglePlayback = () => {
    dispatch(togglePlayback());
  };

  const renderSteps = (sequence: Step[]) => {
    const allSteps = sequence.map((currentElement, index) => {
      const sounds = SEQUENCER_SOUNDS.map((keyName) => {
        let step = index;
        return (
          <IconButton
            className={cn(styles.sound, currentElement[keyName] && styles.active)}
            key={index + keyName}
            onClick={() => toggleSound(keyName, step)}
          >
            <AdbIcon />
          </IconButton>
        );
      });

      return (
        <ul className={styles.step} id={"step-" + index.toString()} key={index++}>
          {sounds}
        </ul>
      );
    });

    return allSteps;
  };

  return (
    <div className={styles.sequencer}>
      <div className={styles.controls}>
        <Button
          className={styles.play}
          variant={isPlaying ? "outlined" : "contained"}
          size={"large"}
          disableElevation={true}
          onClick={handleTogglePlayback}
        >
          {isPlaying ? "STOP" : "PLAY"}
        </Button>
      </div>
      <div className={styles.steps}>{renderSteps(sequenceFromState)}</div>
    </div>
  );
};
