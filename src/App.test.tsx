import React from "react";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import App from "./App";
import type { SoundName } from "./sounds";
import { stopSequencer } from "./state/sequencer/Sequencer.functions";
import { setupStore } from "./state/store";

let played: string[];
let playedSources: (string | null)[];

beforeEach(() => {
  jest.useFakeTimers();
  played = [];
  playedSources = [];
  jest.spyOn(window.HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
  jest
    .spyOn(window.HTMLMediaElement.prototype, "play")
    .mockImplementation(function (this: HTMLMediaElement) {
      played.push(this.id);
      playedSources.push(this.getAttribute("src"));
      return Promise.resolve();
    });
  render(
    <Provider store={setupStore()}>
      <App />
    </Provider>,
  );
});

afterEach(() => {
  stopSequencer();
  jest.useRealTimers();
});

const advance = (ms: number) => act(() => void jest.advanceTimersByTime(ms));
const takePlayed = () => played.splice(0);
const display = () => document.getElementById("display");
const cell = (sound: SoundName, step: number) =>
  screen.getByRole("button", { name: `${sound}, step ${step}` });
const press = (name: "PLAY" | "STOP") => fireEvent.click(screen.getByRole("button", { name }));

test("every step has a cell for every sound, in the sequencer order", () => {
  const cells = document.getElementById("step-0")!.querySelectorAll("button");

  expect(Array.from(cells, (button) => button.getAttribute("aria-label"))).toEqual([
    "kick, step 1",
    "hihat, step 1",
    "hihat_o, step 1",
    "snare_1, step 1",
    "snare_2, step 1",
    "tom_1, step 1",
    "tom_2, step 1",
    "ride, step 1",
    "crash, step 1",
    "footstep, step 1",
    "snowball, step 1",
    "bottlepick, step 1",
  ]);
});

// Written out on purpose: expectations taken from SOUNDS would accept a wrong mapping.
test.each([
  ["Q", "hihat_o", "hihat_o.wav"],
  ["W", "crash", "crash.wav"],
  ["E", "ride", "ride.wav"],
  ["A", "hihat", "test.wav"],
  ["S", "tom_1", "tom_1.wav"],
  ["D", "tom_2", "tom_2.wav"],
  ["Z", "kick", "kick.wav"],
  ["X", "snare_1", "snare_1.wav"],
  ["C", "snare_2", "snare_2.wav"],
  ["R", "snowball", "snowball.wav"],
  ["T", "bottlepick", "bottlepick.wav"],
  ["Y", "footstep", "footstep.wav"],
])("key %s and the %s pad play %s", (key, name, file) => {
  const expectHit = () => {
    expect(playedSources).toEqual([file]);
    expect(takePlayed()).toEqual([name]);
    expect(display()?.textContent).toBe(name);
    playedSources = [];
  };

  for (const pressed of [key, key.toLowerCase()]) {
    fireEvent.keyDown(window, { key: pressed });
    expectHit();
  }

  fireEvent.click(document.getElementById("drum-pad-" + name)!);
  expectHit();
});

test("a pad is a button that plays its sound", () => {
  const pad = screen.getByRole("button", { name: /^kick\s*Z$/ });

  expect(pad.tagName).toBe("BUTTON");
  expect(pad).toHaveAttribute("type", "button");
  fireEvent.click(pad);
  expect(takePlayed()).toEqual(["kick"]);
});

test("a retriggered sample is paused and rewound before it plays again", () => {
  const audio = document.getElementById("kick") as HTMLAudioElement;
  const calls: string[] = [];
  jest.spyOn(window.HTMLMediaElement.prototype, "pause").mockImplementation(() => {
    calls.push("pause");
  });
  jest
    .spyOn(window.HTMLMediaElement.prototype, "play")
    .mockImplementation(function (this: HTMLMediaElement) {
      calls.push("play at " + this.currentTime);
      return Promise.resolve();
    });
  audio.currentTime = 5;

  fireEvent.keyDown(window, { key: "z" });

  expect(calls).toEqual(["pause", "play at 0"]);
});

test("keys work without focus and an unmapped key blanks the display", () => {
  expect(display()).toHaveTextContent(":: PRESS A KEY TO PLAY ::");

  fireEvent.keyDown(document.body, { key: "z" });
  expect(takePlayed()).toEqual(["kick"]);

  fireEvent.keyDown(document.body, { key: "p" });
  expect(takePlayed()).toEqual([]);
  expect(display()).toBeEmptyDOMElement();
});

test("keys with a modifier are ignored", () => {
  fireEvent.keyDown(window, { key: "r", metaKey: true });
  fireEvent.keyDown(window, { key: "c", ctrlKey: true });
  fireEvent.keyDown(window, { key: "z", altKey: true });
  fireEvent.keyDown(window, { key: "Meta", metaKey: true });

  expect(takePlayed()).toEqual([]);
  expect(display()).toHaveTextContent(":: PRESS A KEY TO PLAY ::");
});

test("steps follow each other every 100 ms and wrap around", () => {
  fireEvent.click(cell("kick", 1));
  fireEvent.click(cell("ride", 2));
  fireEvent.click(cell("crash", 16));
  expect(cell("kick", 1)).toHaveAttribute("aria-pressed", "true");
  expect(cell("kick", 1).className).toContain("active");

  press("PLAY");
  expect(takePlayed()).toEqual(["kick"]);
  advance(99);
  expect(takePlayed()).toEqual([]);
  advance(1);
  expect(takePlayed()).toEqual(["ride"]);
  advance(1400);
  expect(takePlayed()).toEqual(["crash"]);
  advance(100);
  expect(takePlayed()).toEqual(["kick"]);
});

test("edits during playback are heard at once and stop ends playback", () => {
  fireEvent.click(cell("kick", 1));
  fireEvent.click(cell("ride", 3));
  press("PLAY");
  fireEvent.click(cell("crash", 2));
  fireEvent.click(cell("ride", 3));
  advance(200);
  expect(takePlayed()).toEqual(["kick", "crash"]);

  press("STOP");
  advance(5000);
  expect(takePlayed()).toEqual([]);

  press("PLAY");
  advance(100);
  expect(takePlayed()).toEqual(["kick", "crash"]);
});

test("repeated toggles leave a single loop", () => {
  fireEvent.click(cell("kick", 1));
  press("PLAY");
  press("STOP");
  press("PLAY");
  takePlayed();

  advance(1600);
  expect(takePlayed()).toEqual(["kick"]);
});

describe("play() errors", () => {
  const hitWithRejection = async (error: DOMException) => {
    const log = jest.spyOn(console, "error").mockImplementation(() => {});
    jest.spyOn(window.HTMLMediaElement.prototype, "play").mockRejectedValue(error);
    fireEvent.keyDown(window, { key: "z" });
    await act(async () => {});
    return log;
  };

  test("AbortError is ignored", async () => {
    const log = await hitWithRejection(new DOMException("interrupted", "AbortError"));
    expect(log).not.toHaveBeenCalled();
  });

  test("other errors are reported", async () => {
    const error = new DOMException("blocked", "NotAllowedError");
    const log = await hitWithRejection(error);
    expect(log).toHaveBeenCalledWith(error);
  });
});
