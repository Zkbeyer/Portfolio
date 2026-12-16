import { person } from "../../content/site";

export const INTRO_LINES = [
  "I build the software behind data games and test systems.",
  "Choose an object to look closer.",
] as const;

export const STILL_INTRO_LINES = [INTRO_LINES[0], "Explore the projects below."] as const;
export const HERO_ROLE = "Software engineer · Backend & infrastructure";
export const HERO_META = `Mizzou CS · Next at ${person.next.org} · Feb ${person.next.when}`;

const WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
/** 6 → "six" (falls back to digits past twelve). */
export const numberWord = (n: number) => WORDS[n] ?? String(n);
