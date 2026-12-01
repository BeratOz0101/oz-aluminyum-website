"use client";

/**
 * TEMPORARY architectural stand-in for missing showroom-pavilion.glb.
 * Visually communicates glass + aluminum language; replace via PavilionModel.
 */

function AluminumFrame({
  args,
  position,
  rotation,
}: {
  args: [number, number, number];
  position: [number, number, number];
  rotation?: [number, number, number];
}) {
  return (
    <mesh position={position} rotation={rotation} castShadow receiveShadow>
      <boxGeometry args={args} />
      <meshStandardMaterial
        color="#2a2e33"
        metalness={0.92}
        roughness={0.28}
      />
    </mesh>
  );
}

function GlassPane({
  args,
  position,
  rotation,
}: {
  args: [number, number, number];
  position: [number, number, number];
  rotation?: [number, number, number];
}) {
  return (
    <mesh position={position} rotation={rotation}>
      <boxGeometry args={args} />
      <meshPhysicalMaterial
        color="#d7e4ef"
        metalness={0}
        roughness={0.05}
        transmission={0.86}
        thickness={0.15}
        transparent
        opacity={0.9}
        ior={1.45}
      />
    </mesh>
  );
}

export function TemporaryPavilion() {
  return (
    <group>
      {/* Ground plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[28, 28]} />
        <meshStandardMaterial color="#1a1d22" roughness={0.92} metalness={0.05} />
      </mesh>

      {/* Plinth */}
      <mesh position={[0, 0.08, 0]} receiveShadow castShadow>
        <boxGeometry args={[9.2, 0.16, 7.2]} />
        <meshStandardMaterial color="#3a3f46" roughness={0.75} metalness={0.15} />
      </mesh>

      {/* Floor deck */}
      <mesh position={[0, 0.18, 0]} receiveShadow>
        <boxGeometry args={[8.6, 0.06, 6.6]} />
        <meshStandardMaterial color="#cfc8bc" roughness={0.7} metalness={0.05} />
      </mesh>

      {/* Rear solid wall */}
      <mesh position={[0, 1.7, -3.1]} castShadow receiveShadow>
        <boxGeometry args={[8.4, 3.2, 0.28]} />
        <meshStandardMaterial color="#4a5058" roughness={0.85} metalness={0.08} />
      </mesh>

      {/* Roof slab */}
      <mesh position={[0, 3.35, -0.2]} castShadow receiveShadow>
        <boxGeometry args={[9, 0.18, 7]} />
        <meshStandardMaterial color="#2f343b" roughness={0.55} metalness={0.35} />
      </mesh>

      {/* Front glazed wall — aluminum mullions + glass */}
      <AluminumFrame args={[8.4, 0.12, 0.12]} position={[0, 0.35, 3.05]} />
      <AluminumFrame args={[8.4, 0.12, 0.12]} position={[0, 3.15, 3.05]} />
      <AluminumFrame args={[0.12, 2.92, 0.12]} position={[-4.14, 1.75, 3.05]} />
      <AluminumFrame args={[0.12, 2.92, 0.12]} position={[4.14, 1.75, 3.05]} />
      <AluminumFrame args={[0.1, 2.92, 0.1]} position={[-1.38, 1.75, 3.05]} />
      <AluminumFrame args={[0.1, 2.92, 0.1]} position={[1.38, 1.75, 3.05]} />
      <AluminumFrame args={[8.4, 0.08, 0.08]} position={[0, 1.75, 3.05]} />

      <GlassPane args={[2.55, 2.65, 0.04]} position={[-2.76, 1.75, 3.05]} />
      <GlassPane args={[2.55, 2.65, 0.04]} position={[0, 1.75, 3.05]} />
      <GlassPane args={[2.55, 2.65, 0.04]} position={[2.76, 1.75, 3.05]} />

      {/* Side glass screens */}
      <AluminumFrame args={[0.12, 2.9, 5.8]} position={[-4.2, 1.7, 0]} />
      <GlassPane args={[0.04, 2.55, 5.2]} position={[-4.12, 1.7, 0.15]} />
      <AluminumFrame args={[0.12, 2.9, 5.8]} position={[4.2, 1.7, 0]} />
      <GlassPane args={[0.04, 2.55, 5.2]} position={[4.12, 1.7, 0.15]} />

      {/* Interior accent wall / product display plinth */}
      <mesh position={[-2.2, 0.55, -1.4]} castShadow>
        <boxGeometry args={[1.8, 0.7, 0.9]} />
        <meshStandardMaterial color="#23272d" metalness={0.6} roughness={0.35} />
      </mesh>
      <mesh position={[-2.2, 1.25, -1.4]} castShadow>
        <boxGeometry args={[1.2, 0.7, 0.08]} />
        <meshPhysicalMaterial
          color="#c5d5e4"
          transmission={0.7}
          roughness={0.08}
          thickness={0.2}
          transparent
        />
      </mesh>

      {/* Soft exterior path light markers */}
      <mesh position={[-3.2, 0.05, 4.2]}>
        <cylinderGeometry args={[0.08, 0.08, 0.04, 16]} />
        <meshStandardMaterial
          color="#f0ebe3"
          emissive="#d9cbb8"
          emissiveIntensity={0.35}
        />
      </mesh>
      <mesh position={[3.2, 0.05, 4.2]}>
        <cylinderGeometry args={[0.08, 0.08, 0.04, 16]} />
        <meshStandardMaterial
          color="#f0ebe3"
          emissive="#d9cbb8"
          emissiveIntensity={0.35}
        />
      </mesh>
    </group>
  );
}
