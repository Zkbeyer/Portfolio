import { useLayoutEffect, useRef } from "react";
import { Color, InstancedMesh, Object3D } from "three";
import type { Leaf } from "./vine";

/** One geometry, one material and one draw per animated crown or trailing group. */
export function Leaves({ leaves }: { leaves: Leaf[] }) {
  const ref = useRef<InstancedMesh>(null);
  useLayoutEffect(() => {
    const mesh = ref.current!;
    const leaf = new Object3D();
    const tint = new Color();
    leaves.forEach(({p, rot, s, color}, i) => {
      leaf.position.copy(p);
      leaf.rotation.set(...rot);
      leaf.scale.set(s, s * 0.18, s * 0.7);
      leaf.updateMatrix();
      mesh.setMatrixAt(i, leaf.matrix);
      mesh.setColorAt(i, tint.set(color));
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, [leaves]);
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, leaves.length]}>
      <sphereGeometry args={[1, 10, 6]} />
      <meshStandardMaterial roughness={0.66} />
    </instancedMesh>
  );
}
