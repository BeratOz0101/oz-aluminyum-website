"use client";

import { useGLTF } from "@react-three/drei";
import {
  Component,
  Suspense,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { Group } from "three";
import { EXPERIENCE_MODEL } from "@/lib/experience/config";
import { TemporaryPavilion } from "@/components/experience/TemporaryPavilion";

type PavilionModelProps = {
  onResolved: (source: "glb" | "temporary") => void;
};

type ProbeState = "probing" | "missing" | "available";

/**
 * Resource lifecycle note:
 * `Object3D.clone()` shares geometry and materials with the useGLTF cache.
 * We clone once via useMemo (not every render) and must NOT dispose shared
 * geometries/materials/textures on unmount — that would break the cache and
 * any later remount of the same GLB path. R3F removes the clone graph from
 * the scene; the loader cache retains the original until useGLTF.clear(path).
 * Deep-owned clones would be needed only if we mutate materials per-instance.
 */

class ModelErrorBoundary extends Component<
  {
    fallback: ReactNode;
    onRecoverableError: () => void;
    children: ReactNode;
  },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onRecoverableError();
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function GlbPavilion({
  url,
  onReady,
}: {
  url: string;
  onReady: () => void;
}) {
  const { scene } = useGLTF(url, EXPERIENCE_MODEL.draco);
  const clone = useMemo(() => scene.clone(true) as Group, [scene]);
  const readyOnceRef = useRef(false);

  useEffect(() => {
    if (readyOnceRef.current) return;
    readyOnceRef.current = true;
    onReady();
  }, [clone, onReady]);

  return <primitive object={clone} />;
}

function GlbWithBoundary({
  onResolved,
}: {
  onResolved: (source: "glb" | "temporary") => void;
}) {
  const [failed, setFailed] = useState(false);

  const handleRecoverable = () => {
    setFailed(true);
    onResolved("temporary");
  };

  if (failed) {
    return <TemporaryPavilion />;
  }

  return (
    <ModelErrorBoundary
      fallback={<TemporaryPavilion />}
      onRecoverableError={handleRecoverable}
    >
      <Suspense fallback={<TemporaryPavilion />}>
        <GlbPavilion
          url={EXPERIENCE_MODEL.pavilionGlb}
          onReady={() => onResolved("glb")}
        />
      </Suspense>
    </ModelErrorBoundary>
  );
}

/**
 * Probe file existence, then load GLB only when present.
 * Scene readiness is reported only after TemporaryPavilion path is chosen
 * or after the GLB scene graph has mounted successfully.
 */
export function PavilionModel({ onResolved }: PavilionModelProps) {
  const [probe, setProbe] = useState<ProbeState>("probing");
  const resolvedRef = useRef<false | "glb" | "temporary">(false);
  const onResolvedRef = useRef(onResolved);

  useEffect(() => {
    onResolvedRef.current = onResolved;
  }, [onResolved]);

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();

    const resolveOnce = (source: "glb" | "temporary") => {
      if (resolvedRef.current) return;
      resolvedRef.current = source;
      onResolvedRef.current(source);
    };

    async function probeFile() {
      try {
        const res = await fetch(EXPERIENCE_MODEL.pavilionGlb, {
          method: "HEAD",
          signal: controller.signal,
        });
        if (cancelled) return;
        if (res.ok) {
          setProbe("available");
          return;
        }
      } catch {
        // Network / abort → temporary stand-in
      }
      if (cancelled) return;
      setProbe("missing");
      resolveOnce("temporary");
    }

    void probeFile();
    return () => {
      cancelled = true;
      controller.abort();
    };
  }, []);

  const resolveFromChild = (source: "glb" | "temporary") => {
    if (resolvedRef.current) return;
    resolvedRef.current = source;
    onResolvedRef.current(source);
  };

  if (probe === "probing" || probe === "missing") {
    return <TemporaryPavilion />;
  }

  return <GlbWithBoundary onResolved={resolveFromChild} />;
}
