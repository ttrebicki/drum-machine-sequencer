# Drum machine with sequencer

A browser drum machine with twelve sample pads and a 16-step sequencer for programming loops.

**Live demo:** https://ttrebicki.github.io/drum-machine-sequencer/

## Features

- **Pads.** Twelve samples: kick, two snares, closed and open hi-hat, two toms, ride, crash, and three found sounds (footstep, snowball, bottle). Clicking a pad plays its sample and animates the pad.
- **Sequencer.** A grid of 16 steps by 12 sounds. Toggle any step on or off, press play, and the pattern loops at 150 BPM in sixteenth notes. A marker lights up the step that is playing.

## How it is built

The app keeps its state in Redux Toolkit, in two slices: one for the pads and one for the sequencer pattern. The pattern is a list of 16 steps, and each step records which sounds are on.

Playback is a chain of timeouts. Each step plays its sounds and schedules the next step after `60000 / BPM / 4` ms, so one step is a sixteenth note. A single module-level timer makes sure only one loop runs at a time.

Each sample is an HTML `<audio>` element. Playing a sound rewinds the element to the start, so fast repeats retrigger cleanly.

## Stack

React 18, TypeScript, Redux Toolkit, Sass (CSS modules), Material UI, Create React App. Deployed to GitHub Pages with the `gh-pages` package.

## Branches

- `main`: the source code.
- `gh-pages`: the built site that GitHub Pages serves. `npm run deploy` rebuilds it, so don't edit it by hand.

## Run locally

```bash
yarn install
yarn start
```

Then open http://localhost:3000. To publish a new version of the live demo, run `npm run deploy`.
