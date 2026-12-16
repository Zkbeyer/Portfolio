import { person } from "../../content/site";

export const INTRO_LINES = [
  "I build data tools, games and the systems that run them.",
  "Choose an object or explore a project.",
] as const;

export const STILL_INTRO_LINES = [INTRO_LINES[0], "Explore the projects below."] as const;
export const HERO_ROLE = "Software engineer · Backend & infrastructure";
export const HERO_META = `Mizzou CS · Next at ${person.next.org} · Feb ${person.next.when}`;

const WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
/** 6 → "six" (falls back to digits past twelve). */
export const numberWord = (n: number) => WORDS[n] ?? String(n);
