import { useSyncExternalStore } from "react";

export type IntroState = "waiting" | "running" | "done";
let intro: IntroState = "waiting";
const introListeners = new Set<() => void>();
export function setIntroState(next: IntroState) {
  if (next === intro) return;
  intro = next;
  introListeners.forEach((l) => l());
}
export function useIntroState() {
  return useSyncExternalStore(
    (cb) => {
      introListeners.add(cb);
      return () => introListeners.delete(cb);
    },
    () => intro,
    () => "waiting" as IntroState,
  );
}
