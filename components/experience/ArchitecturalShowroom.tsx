"use client";

import { ContactShadows, Environment } from "@react-three/drei";
import type { RefObject } from "react";
import { PavilionModel } from "@/components/experience/PavilionModel";
import { ShowroomCamera } from "@/components/experience/ShowroomCamera";
import { ShowroomHotspot } from "@/components/experience/ShowroomHotspot";

type ArchitecturalShowroomProps = {
  hotspotOpen: boolean;
  onHotspotSelect: () => void;
  hotspotTriggerRef: RefObject<HTMLButtonElement | null>;
  onModelResolved: (source: "glb" | "temporary") => void;
  reducedMotion: boolean;
  controlsEnabled: boolean;
};

export function ArchitecturalShowroom({
  hotspotOpen,
  onHotspotSelect,
  hotspotTriggerRef,
  onModelResolved,
  reducedMotion,
  controlsEnabled,
}: ArchitecturalShowroomProps) {
  return (
    <>
      <color attach="background" args={["#0e1115"]} />
      <fog attach="fog" args={["#0e1115", 14, 34]} />

      <ambientLight intensity={0.35} />
      <directionalLight
        castShadow
        position={[6, 10, 4]}
        intensity={1.35}
        shadow-mapSize={[1024, 1024]}
        shadow-camera-far={30}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
      />
      <directionalLight position={[-4, 3, -2]} intensity={0.35} color="#9eb4c7" />

      <Environment preset="city" environmentIntensity={0.45} />

      <PavilionModel onResolved={onModelResolved} />
      <ShowroomHotspot
        active={hotspotOpen}
        onSelect={onHotspotSelect}
        triggerRef={hotspotTriggerRef}
      />
      <ContactShadows
        position={[0, 0.02, 0]}
        opacity={0.45}
        scale={18}
        blur={2.4}
        far={8}
      />

      <ShowroomCamera enabled={controlsEnabled} reducedMotion={reducedMotion} />
    </>
  );
}
