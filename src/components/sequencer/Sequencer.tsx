import React from "react";

import cn from "classnames";

import { SEQUENCER_SOUNDS } from "../../sounds";
import {
  isPlayingSelector,
  sequenceSelector,
  toggleHit,
  togglePlayback,
} from "../../state/sequencer/SequencerSlice";
import { useAppDispatch, useAppSelector } from "../../state/store";
import styles from "./Sequencer.module.scss";
import { Button, IconButton, useMediaQuery } from "@mui/material";
import AdbIcon from "@mui/icons-material/Adb";

// Same breakpoint as the mobile styles. Below it the pattern is split, each half with its own names.
const NARROW_QUERY = "(max-width: 767px)";
const STEPS_PER_BEAT = 4;
const STEPS_PER_NARROW_BLOCK = 8;

export const Sequencer = () => {
  const sequence = useAppSelector(sequenceSelector);
  const isPlaying = useAppSelector(isPlayingSelector);
  const isNarrow = useMediaQuery(NARROW_QUERY, { noSsr: true });
  const dispatch = useAppDispatch();

  const blockSize = isNarrow ? STEPS_PER_NARROW_BLOCK : sequence.length;
  const blockStarts = Array.from({ length: sequence.length / blockSize }, (_, i) => i * blockSize);

  return (
    <div className={styles.sequencer}>
      <div className={styles.controls}>
        <Button
          className={styles.play}
          variant={isPlaying ? "outlined" : "contained"}
          size={"large"}
          disableElevation={true}
          onClick={() => dispatch(togglePlayback())}
        >
          {isPlaying ? "STOP" : "PLAY"}
        </Button>
      </div>
      <div className={styles.steps}>
        {blockStarts.map((start) => (
          <div className={styles.block} key={start}>
            <div className={styles.names} aria-hidden="true">
              {SEQUENCER_SOUNDS.map((sound) => (
                <span className={styles.name} key={sound}>
                  {sound}
                </span>
              ))}
            </div>
            {sequence.slice(start, start + blockSize).map((step, offset) => {
              const index = start + offset;
              const startsBeat = offset > 0 && index % STEPS_PER_BEAT === 0;

              return (
                <div
                  className={cn(styles.step, startsBeat && styles.beat)}
                  id={"step-" + index}
                  key={index}
                >
                  {SEQUENCER_SOUNDS.map((sound) => (
                    <IconButton
                      className={cn(styles.sound, step[sound] && styles.active)}
                      key={sound}
                      aria-label={`${sound}, step ${index + 1}`}
                      aria-pressed={Boolean(step[sound])}
                      onClick={() => dispatch(toggleHit({ sound, step: index }))}
                    >
                      <AdbIcon />
                    </IconButton>
                  ))}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};
