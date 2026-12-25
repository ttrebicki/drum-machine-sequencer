import React, { KeyboardEvent } from "react";
import { DrumMachine } from "./components/drumMachine/DrumMachine";
import { SOUNDS } from "./sounds";
import { hit } from "./state/drumMachine/drumMachineSlice";
import { useAppDispatch } from "./state/store";

const App = () => {
  const dispatch = useAppDispatch();
  const handleKeyDown = (event: KeyboardEvent) => {
    const key = event.key.toUpperCase();
    dispatch(hit(SOUNDS.find((sound) => sound.key === key)?.name));
  };

  return (
    <div className="App" onKeyDown={handleKeyDown} tabIndex={0}>
      <DrumMachine />
    </div>
  );
};

export default App;
