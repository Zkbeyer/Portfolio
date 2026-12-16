import { useLayoutEffect, useRef } from "react";
import { CanvasTexture, InstancedMesh, Matrix4 } from "three";
import { useDisposable } from "../hooks/useDisposable";
import { ANCHORS, CONSOLE, DESK, SHELF, WINDOW } from "./layout";

// Soft occlusion placed on receiving surfaces. All ellipses share one unlit draw.
type Footprint = [x: number, y: number, z: number, width: number, depth: number];
const desk = DESK.topY + 0.001;
const shelf = SHELF.center[1] + 0.023;
const footprints: Footprint[] = [
  [DESK.centerX, 0.005, -1.08, 2.55, 1.48],
  [-1.82, 0.002, -0.62, 1.36, 1.16],
  [1.67, 0.005, -1.29, 2.02, 0.9],
  [2.45, 0.002, -0.95, 0.89, 0.67],
  [0.7, 0.005, -1.34, 0.63, 0.45],
  [ANCHORS.mug[0], desk, ANCHORS.mug[2], 0.19, 0.13],
  [-1.18, desk, -1.36, 0.34, 0.32],
  [0.2, desk, -0.98, 0.56, 0.36],
  [-0.31, desk, -1.38, 1.73, 0.49],
  [-0.6, desk + 0.065, -1.38, 0.4, 0.26],
  [0.1, desk + 0.065, -1.36, 0.33, 0.26],
  [-1.29, shelf, -1.45, 0.24, 0.19],
  [-1.48, shelf, -1.45, 0.28, 0.19],
  [-2.04, shelf, -1.45, 0.75, 0.32],
  [1.42, CONSOLE.topY + 0.001, -1.36, 0.64, 0.41],
  [2.16, CONSOLE.topY + 0.001, -1.38, 0.32, 0.29],
  [1.62, WINDOW.y0 + 0.001, -1.53, 0.18, 0.12],
];

function falloff() {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, "rgba(0,0,0,.76)");
  grad.addColorStop(0.5, "rgba(0,0,0,.42)");
  grad.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  return new CanvasTexture(c);
}

export function Contacts() {
  const mesh = useRef<InstancedMesh>(null);
  const map = useDisposable(falloff, []);
  useLayoutEffect(() => {
    const m = new Matrix4();
    footprints.forEach(([x, y, z, w, d], i) => {
      m.makeScale(w, 1, d).multiply(new Matrix4().makeRotationX(-Math.PI / 2)).setPosition(x, y, z);
      mesh.current!.setMatrixAt(i, m);
    });
    mesh.current!.instanceMatrix.needsUpdate = true;
  }, []);
  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, footprints.length]}>
      <planeGeometry />
      <meshBasicMaterial map={map} transparent depthWrite={false} toneMapped={false} />
    </instancedMesh>
  );
}
