import React, { useEffect } from "react";
import { DrumMachine } from "./components/drumMachine/DrumMachine";
import { SOUNDS } from "./sounds";
import { hit } from "./state/drumMachine/drumMachineSlice";
import { useAppDispatch } from "./state/store";

const App = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Shortcuts such as Cmd+R or Ctrl+C are not hits.
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const key = event.key.toUpperCase();
      dispatch(hit(SOUNDS.find((sound) => sound.key === key)?.name));
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [dispatch]);

  return (
    <div className="App">
      <DrumMachine />
    </div>
  );
};

export default App;
