"use client";

import { ContactShadows, Environment, OrbitControls } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";
import { EXPERIENCE_CAMERA } from "@/lib/experience/config";

/**
 * Product Lab scene boundary — placeholder product stand-in.
 * Future GLB products register here without rebuilding the showroom.
 */
function PlaceholderWindowUnit() {
  return (
    <group position={[0, 0, 0]}>
      <mesh position={[0, 1.1, 0]} castShadow>
        <boxGeometry args={[1.6, 2.1, 0.12]} />
        <meshStandardMaterial color="#2a2e33" metalness={0.9} roughness={0.28} />
      </mesh>
      <mesh position={[0, 1.1, 0.02]}>
        <boxGeometry args={[1.25, 1.75, 0.04]} />
        <meshPhysicalMaterial
          color="#d5e2ee"
          transmission={0.82}
          roughness={0.06}
          thickness={0.12}
          transparent
        />
      </mesh>
      <mesh position={[0, 1.1, 0.01]}>
        <boxGeometry args={[0.06, 1.75, 0.06]} />
        <meshStandardMaterial color="#2a2e33" metalness={0.9} roughness={0.28} />
      </mesh>
    </group>
  );
}

export function ProductLabScene({ reducedMotion }: { reducedMotion: boolean }) {
  const { camera, invalidate } = useThree();
  const cfg = EXPERIENCE_CAMERA.productLab;
  const booted = useRef(false);

  // R3F cameras are imperative Three.js objects; mutating them in useFrame is required.
  /* eslint-disable react-hooks/immutability -- Three.js PerspectiveCamera mutation */
  useFrame(() => {
    if (booted.current) return;
    booted.current = true;
    const perspective = camera as THREE.PerspectiveCamera;
    perspective.position.set(...cfg.position);
    perspective.fov = cfg.fov;
    perspective.lookAt(...cfg.target);
    perspective.updateProjectionMatrix();
    invalidate();
  });
  /* eslint-enable react-hooks/immutability */

  return (
    <>
      <color attach="background" args={["#12151a"]} />
      <ambientLight intensity={0.4} />
      <directionalLight position={[3, 5, 4]} intensity={1.2} castShadow />
      <Environment preset="apartment" environmentIntensity={0.4} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <circleGeometry args={[3.2, 48]} />
        <meshStandardMaterial color="#1b1f25" roughness={0.9} />
      </mesh>
      <PlaceholderWindowUnit />
      <ContactShadows opacity={0.4} scale={8} blur={2.2} far={5} />
      <OrbitControls
        enablePan={false}
        target={cfg.target}
        minDistance={1.8}
        maxDistance={5.5}
        enableDamping={!reducedMotion}
        onChange={() => invalidate()}
      />
    </>
  );
}

/** Registry hook for future product scenes */
export const productLabRegistry = {
  aluminumWindow: ProductLabScene,
} as const;
