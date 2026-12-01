"use client";

import { OrbitControls } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef, useState } from "react";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import * as THREE from "three";
import { EXPERIENCE_CAMERA } from "@/lib/experience/config";

type ShowroomCameraProps = {
  enabled: boolean;
  reducedMotion: boolean;
};

export function ShowroomCamera({ enabled, reducedMotion }: ShowroomCameraProps) {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const { camera, invalidate } = useThree();
  const cfg = EXPERIENCE_CAMERA.showroom;
  const [introDone, setIntroDone] = useState(reducedMotion);
  const progressRef = useRef(reducedMotion ? 1 : 0);
  const bootRef = useRef(false);

  const intro = useMemo(
    () => ({
      from: new THREE.Vector3(...cfg.introFrom),
      to: new THREE.Vector3(...cfg.position),
      target: new THREE.Vector3(...cfg.target),
    }),
    [cfg.introFrom, cfg.position, cfg.target],
  );

  // R3F cameras are imperative Three.js objects; mutating them in useFrame is required.
  /* eslint-disable react-hooks/immutability -- Three.js PerspectiveCamera mutation */
  useFrame((_, delta) => {
    const perspective = camera as THREE.PerspectiveCamera;

    if (!bootRef.current) {
      bootRef.current = true;
      perspective.fov = cfg.fov;
      perspective.updateProjectionMatrix();
      if (reducedMotion) {
        perspective.position.copy(intro.to);
        perspective.lookAt(intro.target);
        progressRef.current = 1;
        if (!introDone) setIntroDone(true);
      } else {
        perspective.position.copy(intro.from);
        perspective.lookAt(intro.target);
        progressRef.current = 0;
      }
      invalidate();
      return;
    }

    if (introDone) return;

    progressRef.current = Math.min(
      1,
      progressRef.current + delta / (cfg.introDurationMs / 1000),
    );
    const t = 1 - (1 - progressRef.current) ** 3;
    perspective.position.lerpVectors(intro.from, intro.to, t);
    perspective.lookAt(intro.target);
    invalidate();

    if (progressRef.current >= 1) {
      if (controlsRef.current) {
        controlsRef.current.target.copy(intro.target);
        controlsRef.current.update();
      }
      setIntroDone(true);
    }
  });
  /* eslint-enable react-hooks/immutability */

  return (
    <OrbitControls
      ref={controlsRef}
      enabled={enabled && introDone}
      enablePan={false}
      enableDamping={!reducedMotion}
      minDistance={cfg.minDistance}
      maxDistance={cfg.maxDistance}
      maxPolarAngle={cfg.maxPolarAngle}
      target={cfg.target}
      onChange={() => invalidate()}
    />
  );
}
