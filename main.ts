// One Emoji, One Dream Vacation — make.fun entry
// The entry is exactly one emoji: Mount Fuji (U+1F5FB).
// A snow-capped sacred mountain at dawn — a specific dream trip (Japan),
// vivid as a postcard at a glance, and not the obvious beach/palm default.
// Node 22, stdlib only, no network.
import { mkdirSync, writeFileSync } from "node:fs";

const EMOJI = "\u{1F5FB}"; // 🗻 MOUNT FUJI — one code point, default emoji presentation

// Gate (RULES.txt): /output/entry.txt must be UTF-8 text of 1 to 8
// characters, not only whitespace. The task adds: exactly one emoji,
// nothing else. So assert exactly one code point, and that it is an
// emoji-presentation character (U+1F300–U+1FAFF / U+2600–U+27BF ranges
// cover the pictographs; U+1F5FB sits in the first).
const chars = [...EMOJI];
if (chars.length !== 1) {
  throw new Error(`gate failed: entry is ${chars.length} code points, need exactly 1 emoji`);
}
const cp = chars[0].codePointAt(0);
const isEmoji = (cp >= 0x1f300 && cp <= 0x1faff) || (cp >= 0x2600 && cp <= 0x27bf);
if (!isEmoji) {
  throw new Error(`gate failed: U+${cp.toString(16)} is not an emoji`);
}
if (chars.length < 1 || chars.length > 8) {
  throw new Error(`gate failed: entry is ${chars.length} characters, need 1-8`);
}
if (EMOJI.trim().length === 0) {
  throw new Error("gate failed: entry is only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EMOJI, "utf8");
