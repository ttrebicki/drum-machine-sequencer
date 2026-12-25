import bottlepick from "./files/drumHits/bottlepick.wav";
import crash from "./files/drumHits/crash.wav";
import footstep from "./files/drumHits/footstep.wav";
import hihatOpen from "./files/drumHits/hihat_o.wav";
import kick from "./files/drumHits/kick.wav";
import ride from "./files/drumHits/ride.wav";
import snare1 from "./files/drumHits/snare_1.wav";
import snare2 from "./files/drumHits/snare_2.wav";
import snowball from "./files/drumHits/snowball.wav";
// The hihat pad plays test.wav; hihat.wav is a different, unused sound.
import hihat from "./files/drumHits/test.wav";
import tom1 from "./files/drumHits/tom_1.wav";
import tom2 from "./files/drumHits/tom_2.wav";

// Listed in pad order. `row` is the position in the sequencer, which differs.
export const SOUNDS = [
  { name: "hihat_o", key: "Q", sample: hihatOpen, row: 2 },
  { name: "crash", key: "W", sample: crash, row: 8 },
  { name: "ride", key: "E", sample: ride, row: 7 },
  { name: "hihat", key: "A", sample: hihat, row: 1 },
  { name: "tom_1", key: "S", sample: tom1, row: 5 },
  { name: "tom_2", key: "D", sample: tom2, row: 6 },
  { name: "kick", key: "Z", sample: kick, row: 0 },
  { name: "snare_1", key: "X", sample: snare1, row: 3 },
  { name: "snare_2", key: "C", sample: snare2, row: 4 },
  { name: "snowball", key: "R", sample: snowball, row: 10 },
  { name: "bottlepick", key: "T", sample: bottlepick, row: 11 },
  { name: "footstep", key: "Y", sample: footstep, row: 9 },
] as const;

export type Sound = (typeof SOUNDS)[number];
export type SoundName = Sound["name"];

export const SEQUENCER_SOUNDS: readonly SoundName[] = [...SOUNDS]
  .sort((a, b) => a.row - b.row)
  .map((sound) => sound.name);
