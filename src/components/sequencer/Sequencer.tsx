import React from "react";

import cn from "classnames";

import { SEQUENCER_SOUNDS } from "../../sounds";
import {
  isPlayingSelector,
  sequenceSelector,
  toggleHit,
} from "../../state/sequencer/SequencerSlice";
import { useAppDispatch, useAppSelector } from "../../state/store";
import { RobotIcon } from "../robotIcon/RobotIcon";
import styles from "./Sequencer.module.scss";

const STEPS_PER_BEAT = 4;
// Below 768px the pattern wraps here, and the second half gets its own names.
const STEPS_PER_HALF = 8;

const renderNames = (className: string) => (
  <div className={className} aria-hidden="true">
    {SEQUENCER_SOUNDS.map((sound) => (
      <span className={styles.name} key={sound}>
        {sound}
      </span>
    ))}
  </div>
);

export const Sequencer = () => {
  const sequence = useAppSelector(sequenceSelector);
  const isPlaying = useAppSelector(isPlayingSelector);
  const dispatch = useAppDispatch();

  return (
    <section className={styles.pattern} aria-label="Sequencer">
      <div className={cn(styles.grid, isPlaying && styles.playing)}>
        {renderNames(styles.names)}
        {sequence.map((step, index) => (
          <React.Fragment key={index}>
            {index === STEPS_PER_HALF && renderNames(cn(styles.names, styles.secondNames))}
            <div
              className={cn(
                styles.step,
                index > 0 && index % STEPS_PER_BEAT === 0 && styles.beat,
                index === STEPS_PER_HALF && styles.half,
              )}
              id={"step-" + index}
            >
              {SEQUENCER_SOUNDS.map((sound) => (
                <button
                  type="button"
                  className={cn(styles.sound, step[sound] && styles.active)}
                  key={sound}
                  aria-label={`${sound}, step ${index + 1}`}
                  aria-pressed={Boolean(step[sound])}
                  onClick={() => dispatch(toggleHit({ sound, step: index }))}
                >
                  {step[sound] && <RobotIcon />}
                </button>
              ))}
            </div>
          </React.Fragment>
        ))}
      </div>
    </section>
  );
};
