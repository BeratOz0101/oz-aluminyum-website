"use client";

import { CameraControls, Environment, Lightformer } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import CameraControlsLib from "camera-controls";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { Building } from "@/components/home/facade/Building";
import { facadeShots } from "@/components/home/facade/shots";

type FacadeCanvasProps = {
  activeId: string | null;
  reduced: boolean;
  simple: boolean;
  onSelect: (id: string | null) => void;
};

export default function FacadeCanvas({
  activeId,
  reduced,
  simple,
  onSelect,
}: FacadeCanvasProps) {
  return (
    <Canvas
      shadows
      dpr={simple ? [1, 1.15] : [1, 1.5]}
      camera={{ fov: 36, near: 0.1, far: 80, position: [13.2, 8.2, 16.4] }}
      gl={{
        antialias: !simple,
        alpha: false,
        powerPreference: "high-performance",
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.08,
      }}
      style={{ touchAction: "pan-y", width: "100%", height: "100%" }}
      onPointerMissed={() => onSelect(null)}
    >
      <color attach="background" args={["#14181d"]} />
      <hemisphereLight args={["#d5e2ee", "#8d7b68", 0.55]} />
      <ambientLight intensity={0.12} />
      <directionalLight
        position={[11, 16, 9]}
        intensity={3.1}
        color="#fff3e4"
        castShadow
        shadow-mapSize={simple ? 512 : 1024}
        shadow-bias={-0.00035}
        shadow-camera-near={4}
        shadow-camera-far={36}
        shadow-camera-left={-14}
        shadow-camera-right={14}
        shadow-camera-top={14}
        shadow-camera-bottom={-10}
      />
      <directionalLight position={[-8, 6, -4]} intensity={0.35} color="#9eb8d4" />
      {!simple && (
        <Environment resolution={128} environmentIntensity={0.7}>
          <Lightformer
            form="rect"
            intensity={3}
            color="#ffffff"
            position={[0, 8, 10]}
            scale={[14, 6, 1]}
          />
          <Lightformer
            form="rect"
            intensity={1.4}
            color="#b9d4ee"
            position={[-10, 4, 2]}
            scale={[6, 8, 1]}
          />
          <Lightformer
            form="rect"
            intensity={2.2}
            color="#ffd2a8"
            position={[4, 3, 3]}
            scale={[6, 3, 1]}
          />
        </Environment>
      )}
      <Building
        activeId={activeId}
        reduced={reduced}
        simple={simple}
        onSelect={onSelect}
      />
      <Rig activeId={activeId} reduced={reduced} />
    </Canvas>
  );
}

function Rig({
  activeId,
  reduced,
}: {
  activeId: string | null;
  reduced: boolean;
}) {
  const controls = useRef<CameraControlsLib>(null);

  useEffect(() => {
    const rig = controls.current;
    if (!rig) return;
    const action = CameraControlsLib.ACTION;
    rig.mouseButtons.left = action.ROTATE;
    rig.mouseButtons.right = action.NONE;
    rig.mouseButtons.wheel = action.DOLLY;
    rig.mouseButtons.middle = action.NONE;
    rig.touches.one = action.NONE;
    rig.touches.two = action.TOUCH_ROTATE;
    rig.touches.three = action.NONE;
    rig.minPolarAngle = 0.95;
    rig.maxPolarAngle = Math.PI / 2.08;
    rig.minAzimuthAngle = -0.95;
    rig.maxAzimuthAngle = 0.7;
    rig.minDistance = 6.5;
    rig.maxDistance = 24;
    rig.dollySpeed = 0.35;
    rig.smoothTime = reduced ? 0 : 0.55;
    const shot = facadeShots.overview;
    rig.setLookAt(...shot.from, ...shot.to, false);
  }, [reduced]);

  useEffect(() => {
    const rig = controls.current;
    if (!rig) return;
    const shot = facadeShots[activeId ?? "overview"] ?? facadeShots.overview;
    rig.smoothTime = reduced ? 0 : 0.7;
    void rig.setLookAt(...shot.from, ...shot.to, !reduced);
  }, [activeId, reduced]);

  return (
    <CameraControls
      ref={controls}
      makeDefault
      dollyToCursor={false}
    />
  );
}
