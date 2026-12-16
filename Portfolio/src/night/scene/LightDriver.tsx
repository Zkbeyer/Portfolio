import { useRef, type ReactNode } from "react";
import { useFrame } from "@react-three/fiber";
import {
  AdditiveBlending,
  Color,
  Group,
  Light,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  ShaderMaterial,
  type Material,
} from "three";
import { setIntroState } from "./lights";
import { LEVELS, type LightGroup } from "./lightLevels";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";


/** Warm practicals come up first. Time is wall-clock based even on a slow first frame. */
export function LightDriver() {
  const reduced = usePrefersReducedMotion();
  const started = useRef<number | null>(null);
  const done = useRef(false);
  useFrame(({ scene }) => {
    if (done.current) return;
    const now = performance.now();
    if (started.current === null) {
      started.current = now;
      setIntroState("running");
    }
    const t = reduced ? 1 : (now - started.current) / 1000;
    const rise = (delay: number) => {
      const u = Math.max(0, Math.min(1, (t - delay) / 0.66));
      return u * u * (3 - 2 * u);
    };
    LEVELS.ambient = 0.5 + 0.5 * rise(0);
    LEVELS.desk = rise(0);
    LEVELS.floor = rise(0.09);
    LEVELS.accent = rise(0.16);
    LEVELS.screens = rise(0.22);
    scene.environmentIntensity = 0.24 * LEVELS.ambient;
    if (t >= 0.88) {
      done.current = true;
      setIntroState("done");
    }
  }, -2);
  return null;
}

type Tracked =
  | { kind: "light"; o: Light; base: number }
  | { kind: "emissive"; m: MeshStandardMaterial; base: number }
  | { kind: "basic"; m: MeshBasicMaterial; base: Color; off: Color }
  | { kind: "additive"; o: Mesh };

/**
 * Scales every light and glowing material inside it by LEVELS[group] (with a floor of `min`):
 * light intensity, standard-material emissive, unlit glowing colours (bulbs) and additive glow
 * planes (hidden when dark). Collected lazily on the first frame, after children have built their
 * materials (and after StaticMerge has run — merged meshes are never emissive, so nothing is lost).
 */
export function Dimmable({ group, min = 0, children }: { group: LightGroup; min?: number; children: ReactNode }) {
  const ref = useRef<Group>(null);
  const tracked = useRef<Tracked[] | null>(null);
  const last = useRef(-1);
  useFrame(() => {
    const g = ref.current;
    if (!g) return;
    if (!tracked.current) {
      const list: Tracked[] = [];
      const seen = new Set<Material>();
      g.traverse((o) => {
        if (o instanceof Light) list.push({ kind: "light", o, base: o.intensity });
        if (!(o instanceof Mesh)) return;
        const mats = (Array.isArray(o.material) ? o.material : [o.material]) as Material[];
        for (const m of mats) {
          if (seen.has(m)) continue;
          seen.add(m);
          if (m instanceof MeshStandardMaterial && m.emissive.getHex() !== 0 && m.emissiveIntensity > 0)
            list.push({ kind: "emissive", m, base: m.emissiveIntensity });
          else if (m instanceof MeshBasicMaterial && !m.toneMapped)
            list.push({ kind: "basic", m, base: m.color.clone(), off: m.color.clone().multiplyScalar(0.05) });
          else if (m instanceof ShaderMaterial && m.blending === AdditiveBlending) list.push({ kind: "additive", o });
        }
      });
      tracked.current = list;
    }
    const level = min + (1 - min) * LEVELS[group];
    if (level === last.current) return;
    last.current = level;
    for (const t of tracked.current) {
      if (t.kind === "light") t.o.intensity = t.base * level;
      else if (t.kind === "emissive") t.m.emissiveIntensity = t.base * level;
      else if (t.kind === "basic") t.m.color.copy(t.off).lerp(t.base, level);
      else t.o.visible = level > 0.25;
    }
  });
  return <group ref={ref}>{children}</group>;
}
