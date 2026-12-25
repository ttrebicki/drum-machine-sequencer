import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { SoundName } from "../../sounds";
import type { AppThunk, RootState } from "../store";
import { playAllSteps, stopSequencer } from "./Sequencer.functions";

// A sound missing from a step is off.
export type Step = Partial<Record<SoundName, boolean>>;

interface SequencerState {
  measure: Step[];
  isPlaying: boolean;
}

const STEP_COUNT = 16;
const BPM = 150;

const initialState: SequencerState = {
  measure: Array.from({ length: STEP_COUNT }, (): Step => ({})),
  isPlaying: false,
};

export const sequencerSlice = createSlice({
  name: "sequencer",
  initialState,
  reducers: {
    playbackSet: (state, action: PayloadAction<boolean>) => {
      state.isPlaying = action.payload;
    },
    toggleHit: (state, action: PayloadAction<{ step: number; sound: SoundName }>) => {
      const { step, sound } = action.payload;
      state.measure[step][sound] = !state.measure[step][sound];
    },
  },
});

const { playbackSet } = sequencerSlice.actions;
export const { toggleHit } = sequencerSlice.actions;

export const togglePlayback = (): AppThunk => (dispatch, getState) => {
  const { isPlaying } = getState().sequencer;
  if (isPlaying) {
    stopSequencer();
  } else {
    playAllSteps(() => getState().sequencer.measure, BPM);
  }
  dispatch(playbackSet(!isPlaying));
};

export const sequenceSelector = (state: RootState) => state.sequencer.measure;
export const isPlayingSelector = (state: RootState) => state.sequencer.isPlaying;

export default sequencerSlice.reducer;
