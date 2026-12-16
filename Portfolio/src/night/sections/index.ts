import type { ComponentType } from "react";
import type { PanelId } from "../ui/panelStore";
import { WorkSection } from "./WorkSection";
import { ProjectsSection } from "./ProjectsSection";
import { HomelabSection } from "./HomelabSection";
import { AboutSection } from "./AboutSection";

/**
 * The four "tracks". Each body renders twice: as the detail panel behind an object's second click
 * (`ui/DetailPanel`) and as a plain section below the hero (`ui/Tracks`) — content lives once.
 */
export const TRACKS: Record<PanelId, { kicker: string; title: string; Body: ComponentType }> = {
  work: { kicker: "02 / Career", title: "Experience", Body: WorkSection },
  projects: { kicker: "01 / Projects", title: "Selected work", Body: ProjectsSection },
  homelab: { kicker: "03 / Infrastructure", title: "Inside the homelab", Body: HomelabSection },
  about: { kicker: "04 / Profile", title: "About me", Body: AboutSection },
};
