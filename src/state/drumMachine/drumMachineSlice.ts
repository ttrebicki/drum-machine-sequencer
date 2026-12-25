import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { SoundName } from "../../sounds";
import type { AppThunk, RootState } from "../store";
import { playPad } from "./drumMachine.functions";

interface DrumMachineState {
  currentKey: SoundName | "" | ":: PRESS A KEY TO PLAY ::";
}

const initialState: DrumMachineState = {
  currentKey: ":: PRESS A KEY TO PLAY ::",
};

export const drumsSlice = createSlice({
  name: "drums",
  initialState,
  reducers: {
    currentHitSetter: (state, action: PayloadAction<SoundName | "">) => {
      state.currentKey = action.payload;
    },
  },
});

const { currentHitSetter } = drumsSlice.actions;

// A hit from a pad or the keyboard. `undefined` is an unmapped key: it only blanks the display.
export const hit =
  (sound: SoundName | undefined): AppThunk =>
  (dispatch) => {
    if (sound) playPad(sound);
    dispatch(currentHitSetter(sound ?? ""));
  };

export const selectCurrentKey = (state: RootState) => state.drums.currentKey;

export default drumsSlice.reducer;
