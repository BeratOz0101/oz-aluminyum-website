"use client";

import { Canvas } from "@react-three/fiber";
import { useEffect, useRef, useState, type ReactNode } from "react";

type ExperienceCanvasProps = {
  children: ReactNode;
  className?: string;
  onContextLost?: () => void;
};

export function ExperienceCanvas({
  children,
  className,
  onContextLost,
}: ExperienceCanvasProps) {
  const [canvasEl, setCanvasEl] = useState<HTMLCanvasElement | null>(null);
  const onContextLostRef = useRef(onContextLost);

  useEffect(() => {
    onContextLostRef.current = onContextLost;
  }, [onContextLost]);

  useEffect(() => {
    if (!canvasEl) return;

    const handleLost = (event: Event) => {
      event.preventDefault();
      onContextLostRef.current?.();
    };

    canvasEl.addEventListener("webglcontextlost", handleLost);
    return () => {
      canvasEl.removeEventListener("webglcontextlost", handleLost);
    };
  }, [canvasEl]);

  return (
    <Canvas
      className={className}
      dpr={[1, 1.5]}
      gl={{
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
        stencil: false,
      }}
      shadows
      frameloop="demand"
      camera={{ position: [7.2, 3.6, 8.4], fov: 42, near: 0.1, far: 80 }}
      onCreated={({ gl }) => {
        gl.setClearColor("#0e1115");
        setCanvasEl(gl.domElement);
      }}
    >
      {children}
    </Canvas>
  );
}
