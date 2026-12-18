import { focusOn, useFocus } from "../scene/focus";
import { HOTSPOTS, openFocused, useHovered } from "../scene/hotspots";
import { useAudioPlaying } from "../audio/audioStore";
import { usePanel } from "./panelStore";
import { useCallback, useState } from "react";
import { RoomSheet } from "./RoomSheet";

/**
 * Film-style subtitles at the bottom of the hero. Only show a caption during interaction.
 * Hovering or focusing an object swaps in its line. While an object is focused, "Back to the desk"
 * and a visible "Open ↗" (the second step, for keyboard/touch) sit under the line.
 * Decorative text is aria-hidden: every destination is in the nav.
 */
export function Subtitles({ still = false }: { still?: boolean }) {
  const hovered = useHovered();
  const selected = useFocus();
  const focus = still ? null : selected;
  const panel = usePanel();
  const playing = useAudioPlaying();
  const id = focus ?? hovered;
  const [sheet, setSheet] = useState(false);
  const [coarse] = useState(() => typeof window !== "undefined" && !!window.matchMedia?.("(pointer: coarse)").matches);
  const closeSheet = useCallback(() => setSheet(false), []);

  if (panel) return null; // the detail panel covers the room

  let caption = "";
  if (id) {
    const info = HOTSPOTS[id];
    const focused = focus === id;
    const focusHint = (coarse && info.touchHint) || info.focusHint;
    caption = id === "cassette" && playing ? "Press stop for quiet." : focused && focusHint ? focusHint : info.hint;
  }
  const openLabel = focus ? HOTSPOTS[focus].openLabel : undefined;

  return (
    <div className="night-subs" data-view={focus ?? "desk"}>
      {id && (
        <div className="night-subs__lines" key={id} aria-hidden="true">
          <p>{caption}</p>
        </div>
      )}
      {!focus && (
        <button type="button" className="night-subs__back night-subs__explore" aria-haspopup="dialog" aria-expanded={sheet} onClick={() => setSheet(true)}>
          Look around <span aria-hidden="true">↑</span>
        </button>
      )}
      <RoomSheet open={sheet} onClose={closeSheet} still={still} />
      {focus && (
        <div className="night-subs__actions">
          <button type="button" className="night-subs__back" onClick={() => focusOn(null)}>
            ← Desk <kbd>Esc</kbd>
          </button>
          {openLabel && (
            <button type="button" className="night-subs__back night-subs__open" onClick={() => openFocused(focus)}>
              {openLabel} <span aria-hidden="true">↗</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
}
