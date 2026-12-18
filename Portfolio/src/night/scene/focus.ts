import { useSyncExternalStore } from "react";
import { ANCHORS, type Vec3 } from "./layout";

export type FocusId = "books" | "trend" | "monitor" | "pi" | "plane" | "telescope" | "notebook" | "cassette";

export type CameraShot = { position: Vec3; target: Vec3 };

/** Default framing: facing the desk and window, like the mockup. */
export const BASE_SHOT: CameraShot = { position: [0.05, 1.42, 3.2], target: [0.05, 1.22, -1.6] }; // pulled back for the round-3 layout

/** Close-up for each interactive object (the "look closer" step; a second click opens its detail panel). */
export const SHOTS: Record<FocusId, CameraShot> = {
  books: { position: [-1.98, 2.09, -0.74], target: [-2.09, 1.99, -1.45] },
  trend: { position: [-0.42, 1.22, -0.15], target: ANCHORS.monitor2Screen },
  monitor: { position: [-0.3, 1.2, -0.03], target: [-0.3, 1.17, -1.34] }, // close enough to read the playlist
  pi: { position: [-1.4, 2.07, -1.01], target: [-1.395, 1.934, -1.45] }, // the Pi, its status display and the sticky note
  plane: { position: [1.74, 1.2, -0.88], target: [1.77, 1.1, -1.52] }, // plane + boarding pass on the sill
  telescope: { position: [1.62, 1.34, -0.14], target: [2.43, 1.02, -1.02] }, // telescope close-up
  notebook: { position: [0.2, 1.28, -0.72], target: ANCHORS.notebook }, // close enough to read the resume
  cassette: { position: [1.24, 1.08, -0.56], target: ANCHORS.cassette },
};

let current: FocusId | null = null;
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((l) => l());
}

export function getFocus() {
  return current;
}

/** Ease the camera to an object's close-up (or back to the base shot with `null`). No page scroll. */
export function focusOn(id: FocusId | null) {
  if (current === id) return;
  current = id;
  emit();
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

export function useFocus() {
  return useSyncExternalStore(subscribe, getFocus, () => null);
}
