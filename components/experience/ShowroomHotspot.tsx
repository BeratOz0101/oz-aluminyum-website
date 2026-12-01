"use client";

import { Html } from "@react-three/drei";
import type { RefObject } from "react";
import { SHOWROOM_HOTSPOT } from "@/lib/experience/config";

type ShowroomHotspotProps = {
  active: boolean;
  onSelect: () => void;
  triggerRef: RefObject<HTMLButtonElement | null>;
};

export function ShowroomHotspot({
  active,
  onSelect,
  triggerRef,
}: ShowroomHotspotProps) {
  return (
    <group position={SHOWROOM_HOTSPOT.position}>
      <mesh>
        <sphereGeometry args={[0.09, 24, 24]} />
        <meshStandardMaterial
          color={active ? "#f2efe8" : "#d5d2cc"}
          emissive={active ? "#b7c4d1" : "#6b747f"}
          emissiveIntensity={active ? 0.85 : 0.45}
          roughness={0.35}
          metalness={0.2}
        />
      </mesh>
      <mesh scale={[1.8, 1.8, 1.8]}>
        <sphereGeometry args={[0.09, 24, 24]} />
        <meshBasicMaterial
          color="#ffffff"
          transparent
          opacity={active ? 0.18 : 0.1}
          depthWrite={false}
        />
      </mesh>
      <Html center distanceFactor={8} zIndexRange={[20, 0]}>
        <button
          ref={triggerRef}
          type="button"
          id={`hotspot-trigger-${SHOWROOM_HOTSPOT.id}`}
          onClick={(event) => {
            event.stopPropagation();
            onSelect();
          }}
          className="pointer-events-auto flex size-11 items-center justify-center rounded-full border border-white/50 bg-ink/70 text-[0.65rem] font-semibold tracking-[0.14em] text-white uppercase shadow-lg backdrop-blur-sm transition hover:border-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          aria-label={`${SHOWROOM_HOTSPOT.label} bilgisini aç`}
          aria-expanded={active}
          aria-controls="hotspot-panel"
        >
          +
        </button>
      </Html>
    </group>
  );
}
