import { UnknownAction, configureStore, ThunkAction } from "@reduxjs/toolkit";
import { TypedUseSelectorHook, useDispatch, useSelector } from "react-redux";

import drumsReducer from "./drumMachine/drumMachineSlice";
import sequencerReducer from "./sequencer/SequencerSlice";

export const setupStore = () =>
  configureStore({
    reducer: {
      drums: drumsReducer,
      sequencer: sequencerReducer,
    },
  });

type AppStore = ReturnType<typeof setupStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
export type AppThunk = ThunkAction<void, RootState, unknown, UnknownAction>;

export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

export default setupStore();
