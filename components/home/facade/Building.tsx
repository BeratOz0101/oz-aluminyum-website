"use client";

import { useMemo, useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

type BuildingProps = {
  activeId: string | null;
  reduced: boolean;
  simple: boolean;
  onSelect: (id: string | null) => void;
};

const FRONT = 4.55;

function approach(current: number, goal: number, dt: number, reduced: boolean) {
  if (reduced) return goal;
  return current + (goal - current) * (1 - Math.exp(-dt * 3.4));
}

function Metal({
  color,
  hot,
  focused,
  roughness = 0.38,
  metalness = 0.84,
}: {
  color: string;
  hot: boolean;
  focused: boolean;
  roughness?: number;
  metalness?: number;
}) {
  const mat = useMemo(() => {
    const material = new THREE.MeshStandardMaterial({
      color,
      metalness,
      roughness,
    });
    if (focused && !hot) material.color.multiplyScalar(0.42);
    material.emissive.set(hot ? "#e4d2b0" : "#000000");
    material.emissiveIntensity = hot ? 0.28 : 0;
    return material;
  }, [color, metalness, roughness, hot, focused]);
  return <primitive object={mat} attach="material" />;
}

function Glass({
  hot,
  focused,
  simple,
}: {
  hot: boolean;
  focused: boolean;
  simple: boolean;
}) {
  const mat = useMemo(() => {
    const dim = focused && !hot;
    if (simple) {
      return new THREE.MeshStandardMaterial({
        color: "#d5e4ee",
        metalness: 0.15,
        roughness: 0.08,
        transparent: true,
        opacity: dim ? 0.18 : 0.42,
        emissive: hot ? "#f3e6cf" : "#000000",
        emissiveIntensity: hot ? 0.2 : 0,
        envMapIntensity: 1,
      });
    }
    return new THREE.MeshPhysicalMaterial({
      color: "#d5e6f0",
      metalness: 0,
      roughness: 0.04,
      transmission: dim ? 0.55 : 0.92,
      thickness: 0.35,
      ior: 1.5,
      transparent: true,
      opacity: dim ? 0.55 : 1,
      emissive: hot ? "#f3e6cf" : "#000000",
      emissiveIntensity: hot ? 0.2 : 0,
      envMapIntensity: 1.3,
    });
  }, [simple, hot, focused]);
  return <primitive object={mat} attach="material" />;
}

export function Building({ activeId, reduced, simple, onSelect }: BuildingProps) {
  const idle = useRef<THREE.Group>(null);
  const focused = activeId !== null;

  useFrame(({ clock }) => {
    if (!idle.current) return;
    const sway =
      reduced || focused ? 0 : Math.sin(clock.elapsedTime * 0.18) * 0.035;
    idle.current.rotation.y = sway;
  });

  return (
    <group ref={idle}>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0, 0]} receiveShadow>
        <circleGeometry args={[22, 48]} />
        <meshStandardMaterial color="#c9c1b4" roughness={0.96} metalness={0.02} />
      </mesh>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.01, 5.6]} receiveShadow>
        <planeGeometry args={[18, 6]} />
        <meshStandardMaterial color="#ddd6cb" roughness={0.9} />
      </mesh>

      <group
        onClick={(event) => {
          event.stopPropagation();
          onSelect(null);
        }}
      >
        <Structure simple={simple} />
        <InteriorGlow />
      </group>

      <CurtainWall
        hot={activeId === "giydirme-cephe"}
        focused={focused}
        simple={simple}
        onSelect={() => onSelect("giydirme-cephe")}
      />
      <Composite
        open={activeId === "kompozit"}
        hot={activeId === "kompozit"}
        focused={focused}
        reduced={reduced}
        onSelect={() => onSelect("kompozit")}
      />
      <PunchedWindows
        open={activeId === "pencere"}
        hot={activeId === "pencere"}
        focused={focused}
        reduced={reduced}
        simple={simple}
        onSelect={() => onSelect("pencere")}
      />
      <SlidingTerrace
        open={activeId === "surme"}
        hot={activeId === "surme"}
        focused={focused}
        reduced={reduced}
        simple={simple}
        onSelect={() => onSelect("surme")}
      />
      <Balustrade
        hot={activeId === "korkuluk"}
        focused={focused}
        simple={simple}
        onSelect={() => onSelect("korkuluk")}
      />
      <WinterGarden
        open={activeId === "kis-bahcesi"}
        hot={activeId === "kis-bahcesi"}
        focused={focused}
        reduced={reduced}
        simple={simple}
        onSelect={() => onSelect("kis-bahcesi")}
      />
      <Storefront
        open={activeId === "vitrin"}
        hot={activeId === "vitrin"}
        focused={focused}
        reduced={reduced}
        simple={simple}
        onSelect={() => onSelect("vitrin")}
      />
    </group>
  );
}

function Structure({ simple }: { simple: boolean }) {
  return (
    <group>
      <mesh position={[0, 4.8, -0.25]} castShadow receiveShadow>
        <boxGeometry args={[14.4, 9.5, 8.3]} />
        <meshStandardMaterial color="#3c434b" metalness={0.25} roughness={0.72} />
      </mesh>
      {[0, 3.2, 6.4, 9.6].map((y) => (
        <mesh key={y} position={[0, y, 0.05]} castShadow receiveShadow>
          <boxGeometry args={[15.3, 0.18, 9.35]} />
          <meshStandardMaterial color="#2a3036" metalness={0.45} roughness={0.46} />
        </mesh>
      ))}
      <mesh position={[0, 10.15, -0.1]} castShadow>
        <boxGeometry args={[14.6, 0.7, 8.7]} />
        <meshStandardMaterial color="#1c2127" metalness={0.55} roughness={0.42} />
      </mesh>
      {[-5.2, -1.6, 2.2, 5.8].map((x) => (
        <mesh key={x} position={[x, 1.6, FRONT + 0.12]} castShadow>
          <boxGeometry args={[0.32, 3.2, 0.32]} />
          <meshStandardMaterial color="#242a31" metalness={0.7} roughness={0.35} />
        </mesh>
      ))}
      {!simple &&
        [-1.2, 2.4].map((z) => (
          <mesh key={z} position={[7.35, 6.6, z]} castShadow>
            <boxGeometry args={[0.08, 2.2, 1.1]} />
            <meshStandardMaterial
              color="#d7e4ec"
              metalness={0.2}
              roughness={0.12}
              transparent
              opacity={0.45}
            />
          </mesh>
        ))}
    </group>
  );
}

function InteriorGlow() {
  return (
    <group>
      {[1.7, 4.9, 8.0].map((y) => (
        <mesh key={y} position={[0, y, 3.55]}>
          <planeGeometry args={[12.5, 2.4]} />
          <meshStandardMaterial
            color="#ffc49a"
            emissive="#ff9a4a"
            emissiveIntensity={1.35}
            toneMapped={false}
          />
        </mesh>
      ))}
      <pointLight position={[-3, 5, 2.2]} color="#ffb27a" intensity={6} distance={9} />
      <pointLight position={[3, 8, 2.2]} color="#ffc49a" intensity={5} distance={8} />
      <pointLight position={[0, 2, 2.4]} color="#ffd0a4" intensity={4} distance={7} />
    </group>
  );
}

function pick(
  event: { stopPropagation: () => void },
  onSelect: () => void,
) {
  event.stopPropagation();
  onSelect();
}

function CurtainWall({
  hot,
  focused,
  simple,
  onSelect,
}: {
  hot: boolean;
  focused: boolean;
  simple: boolean;
  onSelect: () => void;
}) {
  const mullions = useMemo(() => {
    const xs: number[] = [];
    for (let x = -7.15; x <= -0.55; x += 0.82) xs.push(x);
    return xs;
  }, []);

  return (
    <group onClick={(event) => pick(event, onSelect)}>
      <mesh position={[-3.85, 6.45, FRONT + 0.06]}>
        <boxGeometry args={[6.7, 6.05, 0.04]} />
        <Glass hot={hot} focused={focused} simple={simple} />
      </mesh>
      {mullions.map((x) => (
        <mesh key={x} position={[x, 6.45, FRONT + 0.1]} castShadow>
          <boxGeometry args={[0.06, 6.05, 0.08]} />
          <Metal color="#1a1f25" hot={hot} focused={focused} metalness={0.9} roughness={0.28} />
        </mesh>
      ))}
      {[4.85, 6.45, 8.05].map((y) => (
        <mesh key={y} position={[-3.85, y, FRONT + 0.1]}>
          <boxGeometry args={[6.7, 0.06, 0.08]} />
          <Metal color="#1a1f25" hot={hot} focused={focused} metalness={0.9} roughness={0.28} />
        </mesh>
      ))}
    </group>
  );
}

function Composite({
  open,
  hot,
  focused,
  reduced,
  onSelect,
}: {
  open: boolean;
  hot: boolean;
  focused: boolean;
  reduced: boolean;
  onSelect: () => void;
}) {
  const panels = useMemo(
    () => [
      { id: "a", x: 0.7, y: 8.55, w: 1.45, h: 1.35 },
      { id: "b", x: 2.25, y: 8.55, w: 1.45, h: 1.35 },
      { id: "c", x: 3.8, y: 8.55, w: 1.45, h: 1.35 },
      { id: "d", x: 5.35, y: 8.55, w: 1.45, h: 1.35 },
      { id: "e", x: 1.15, y: 7.15, w: 2.2, h: 1.15 },
      { id: "f", x: 3.7, y: 7.15, w: 2.4, h: 1.15 },
    ],
    [],
  );
  const group = useRef<THREE.Group>(null);
  const progress = useRef(0);

  useFrame((_, dt) => {
    const goal = open ? 1 : 0;
    progress.current = approach(progress.current, goal, dt, reduced);
    const nodes = group.current?.children ?? [];
    nodes.forEach((child, index) => {
      if (index < 5) return;
      const panel = panels[index - 5];
      if (!panel) return;
      const sign = index % 2 === 0 ? -1 : 1;
      child.position.z = FRONT + 0.16 + progress.current * (0.28 + (index % 3) * 0.05);
      child.position.x = panel.x + progress.current * sign * 0.12;
    });
  });

  return (
    <group ref={group} onClick={(event) => pick(event, onSelect)}>
      {[1.4, 2.9, 4.4, 5.9].map((x) => (
        <mesh key={x} position={[x, 7.9, FRONT + 0.02]}>
          <boxGeometry args={[0.04, 2.7, 0.04]} />
          <meshStandardMaterial color="#8a6840" metalness={0.5} roughness={0.45} />
        </mesh>
      ))}
      <mesh position={[3.2, 7.9, FRONT + 0.02]}>
        <boxGeometry args={[5.2, 0.04, 0.04]} />
        <meshStandardMaterial color="#8a6840" metalness={0.5} roughness={0.45} />
      </mesh>
      {panels.map((panel) => (
        <mesh key={panel.id} position={[panel.x, panel.y, FRONT + 0.16]} castShadow>
          <boxGeometry args={[panel.w, panel.h, 0.06]} />
          <Metal
            color={panel.id === "b" || panel.id === "e" ? "#8e969e" : "#4a525b"}
            hot={hot}
            focused={focused}
            metalness={0.72}
            roughness={0.32}
          />
        </mesh>
      ))}
    </group>
  );
}

function PunchedWindows({
  open,
  hot,
  focused,
  reduced,
  simple,
  onSelect,
}: {
  open: boolean;
  hot: boolean;
  focused: boolean;
  reduced: boolean;
  simple: boolean;
  onSelect: () => void;
}) {
  const sash = useRef<THREE.Group>(null);
  const angle = useRef(0);

  useFrame((_, dt) => {
    angle.current = approach(angle.current, open ? 0.55 : 0, dt, reduced);
    if (sash.current) sash.current.rotation.x = angle.current;
  });

  return (
    <group onClick={(event) => pick(event, onSelect)}>
      <WindowFrame x={2.2} y={7.55} hot={hot} focused={focused} simple={simple} sash={sash} />
      <WindowFrame x={4.15} y={7.55} hot={hot} focused={focused} simple={simple} />
    </group>
  );
}

function WindowFrame({
  x,
  y,
  hot,
  focused,
  simple,
  sash,
}: {
  x: number;
  y: number;
  hot: boolean;
  focused: boolean;
  simple: boolean;
  sash?: RefObject<THREE.Group | null>;
}) {
  return (
    <group position={[x, y, FRONT + 0.2]}>
      <mesh>
        <boxGeometry args={[1.05, 1.45, 0.08]} />
        <Metal color="#1c2228" hot={hot} focused={focused} />
      </mesh>
      <mesh position={[0, 0.32, 0.05]}>
        <boxGeometry args={[0.86, 0.62, 0.03]} />
        <Glass hot={hot} focused={focused} simple={simple} />
      </mesh>
      <group ref={sash} position={[0, -0.08, 0.05]}>
        <mesh position={[0, -0.28, 0]}>
          <boxGeometry args={[0.86, 0.58, 0.04]} />
          <Glass hot={hot} focused={focused} simple={simple} />
        </mesh>
        <mesh position={[0, 0.01, 0.03]}>
          <boxGeometry args={[0.86, 0.035, 0.05]} />
          <Metal color="#e6e2da" hot={hot} focused={focused} metalness={0.65} roughness={0.3} />
        </mesh>
      </group>
    </group>
  );
}

function SlidingTerrace({
  open,
  hot,
  focused,
  reduced,
  simple,
  onSelect,
}: {
  open: boolean;
  hot: boolean;
  focused: boolean;
  reduced: boolean;
  simple: boolean;
  onSelect: () => void;
}) {
  const leaf = useRef<THREE.Group>(null);
  const offset = useRef(0);

  useFrame((_, dt) => {
    offset.current = approach(offset.current, open ? 1.7 : 0, dt, reduced);
    if (leaf.current) leaf.current.position.x = 1.15 + offset.current;
  });

  return (
    <group onClick={(event) => pick(event, onSelect)}>
      <mesh position={[-0.2, 3.36, FRONT + 0.85]} castShadow receiveShadow>
        <boxGeometry args={[11.2, 0.16, 1.7]} />
        <meshStandardMaterial color="#2a3036" metalness={0.4} roughness={0.5} />
      </mesh>
      <mesh position={[-2.4, 4.75, FRONT + 0.08]}>
        <boxGeometry args={[3.2, 2.5, 0.06]} />
        <Glass hot={hot} focused={focused} simple={simple} />
      </mesh>
      <mesh position={[-2.4, 4.75, FRONT + 0.12]}>
        <boxGeometry args={[0.05, 2.5, 0.08]} />
        <Metal color="#1a1f25" hot={hot} focused={focused} />
      </mesh>
      <group ref={leaf} position={[1.15, 4.75, FRONT + 0.14]}>
        <mesh>
          <boxGeometry args={[3.15, 2.5, 0.06]} />
          <Glass hot={hot} focused={focused} simple={simple} />
        </mesh>
        <mesh position={[0.4, 0, 0.04]}>
          <boxGeometry args={[0.05, 2.5, 0.08]} />
          <Metal color="#efeae3" hot={hot} focused={focused} metalness={0.6} roughness={0.28} />
        </mesh>
      </group>
    </group>
  );
}

function Balustrade({
  hot,
  focused,
  simple,
  onSelect,
}: {
  hot: boolean;
  focused: boolean;
  simple: boolean;
  onSelect: () => void;
}) {
  const posts = useMemo(() => {
    const xs: number[] = [];
    for (let x = -5.4; x <= 5.2; x += 1.15) xs.push(x);
    return xs;
  }, []);

  return (
    <group onClick={(event) => pick(event, onSelect)} position={[0, 0, FRONT + 1.62]}>
      <mesh position={[-0.2, 4.15, 0]}>
        <boxGeometry args={[10.8, 0.95, 0.04]} />
        <Glass hot={hot} focused={focused} simple={simple} />
      </mesh>
      <mesh position={[-0.2, 4.64, 0]}>
        <boxGeometry args={[10.9, 0.05, 0.07]} />
        <Metal color="#f2efe8" hot={hot} focused={focused} metalness={0.75} roughness={0.25} />
      </mesh>
      {posts.map((x) => (
        <mesh key={x} position={[x, 4.15, 0]} castShadow>
          <boxGeometry args={[0.045, 1.0, 0.045]} />
          <Metal color="#d9ddd8" hot={hot} focused={focused} metalness={0.8} roughness={0.25} />
        </mesh>
      ))}
    </group>
  );
}

function WinterGarden({
  open,
  hot,
  focused,
  reduced,
  simple,
  onSelect,
}: {
  open: boolean;
  hot: boolean;
  focused: boolean;
  reduced: boolean;
  simple: boolean;
  onSelect: () => void;
}) {
  const folds = useRef<Array<THREE.Group | null>>([null, null, null, null]);
  const progress = useRef(0);

  useFrame((_, dt) => {
    progress.current = approach(progress.current, open ? 1 : 0, dt, reduced);
    folds.current.forEach((fold, index) => {
      if (!fold) return;
      fold.rotation.y = -progress.current * (0.35 + index * 0.22);
    });
  });

  return (
    <group onClick={(event) => pick(event, onSelect)}>
      <mesh position={[6.7, 3.28, 6.15]} castShadow receiveShadow>
        <boxGeometry args={[3.4, 0.14, 2.5]} />
        <meshStandardMaterial color="#2a3036" metalness={0.4} roughness={0.5} />
      </mesh>
      <mesh position={[6.7, 6.45, 6.15]} castShadow>
        <boxGeometry args={[3.5, 0.12, 2.55]} />
        <meshStandardMaterial color="#1c2127" metalness={0.5} roughness={0.4} />
      </mesh>
      {[0, 1, 2, 3].map((index) => (
        <group
          key={index}
          ref={(node) => {
            folds.current[index] = node;
          }}
          position={[5.15 + index * 0.78, 4.85, 7.35]}
        >
          <mesh position={[0.36, 0, 0]}>
            <boxGeometry args={[0.72, 2.9, 0.04]} />
            <Glass hot={hot} focused={focused} simple={simple} />
          </mesh>
          <mesh position={[0.02, 0, 0]}>
            <boxGeometry args={[0.04, 2.9, 0.06]} />
            <Metal color="#efeae3" hot={hot} focused={focused} metalness={0.7} roughness={0.28} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function Storefront({
  open,
  hot,
  focused,
  reduced,
  simple,
  onSelect,
}: {
  open: boolean;
  hot: boolean;
  focused: boolean;
  reduced: boolean;
  simple: boolean;
  onSelect: () => void;
}) {
  const left = useRef<THREE.Group>(null);
  const right = useRef<THREE.Group>(null);
  const progress = useRef(0);

  useFrame((_, dt) => {
    progress.current = approach(progress.current, open ? 1 : 0, dt, reduced);
    if (left.current) left.current.rotation.y = -progress.current * 1.05;
    if (right.current) right.current.rotation.y = progress.current * 1.05;
  });

  return (
    <group onClick={(event) => pick(event, onSelect)}>
      <mesh position={[2.4, 1.55, FRONT + 0.08]}>
        <boxGeometry args={[8.4, 2.55, 0.04]} />
        <Glass hot={hot} focused={focused} simple={simple} />
      </mesh>
      {[-1.2, 0.8, 2.8, 4.8, 6.4].map((x) => (
        <mesh key={x} position={[x, 1.55, FRONT + 0.12]}>
          <boxGeometry args={[0.05, 2.55, 0.06]} />
          <Metal color="#1a1f25" hot={hot} focused={focused} />
        </mesh>
      ))}
      <group ref={left} position={[-3.55, 1.55, FRONT + 0.14]}>
        <mesh position={[0.48, 0, -0.02]}>
          <boxGeometry args={[1.02, 2.62, 0.04]} />
          <Metal color="#1a1f25" hot={hot} focused={focused} />
        </mesh>
        <mesh position={[0.48, 0, 0.02]}>
          <boxGeometry args={[0.86, 2.4, 0.04]} />
          <Glass hot={hot} focused={focused} simple={simple} />
        </mesh>
        <mesh position={[0.9, 0, 0.04]}>
          <boxGeometry args={[0.04, 0.5, 0.06]} />
          <Metal color="#f2efe8" hot={hot} focused={focused} metalness={0.7} roughness={0.25} />
        </mesh>
      </group>
      <group ref={right} position={[-1.55, 1.55, FRONT + 0.14]}>
        <mesh position={[-0.48, 0, -0.02]}>
          <boxGeometry args={[1.02, 2.62, 0.04]} />
          <Metal color="#1a1f25" hot={hot} focused={focused} />
        </mesh>
        <mesh position={[-0.48, 0, 0.02]}>
          <boxGeometry args={[0.86, 2.4, 0.04]} />
          <Glass hot={hot} focused={focused} simple={simple} />
        </mesh>
        <mesh position={[-0.9, 0, 0.04]}>
          <boxGeometry args={[0.04, 0.5, 0.06]} />
          <Metal color="#f2efe8" hot={hot} focused={focused} metalness={0.7} roughness={0.25} />
        </mesh>
      </group>
    </group>
  );
}
