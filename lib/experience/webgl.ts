/**
 * Experience capability store — stable primitive snapshots for useSyncExternalStore.
 * Never return freshly allocated objects from getSnapshot / getServerSnapshot.
 */

export type ExperienceCapability =
  | "supported"
  | "no-webgl"
  | "mobile-policy"
  | "reduced-motion";

export type WebGlSupport = {
  supported: boolean;
  reason?: "no-webgl" | "reduced-motion" | "mobile-policy";
};

/** Deterministic SSR / hydration snapshot — no window access. */
export const EXPERIENCE_CAPABILITY_SERVER_SNAPSHOT: ExperienceCapability =
  "no-webgl";

type MediaPolicyKey = string;

type MediaPolicy = {
  reducedMotion: boolean;
  coarse: boolean;
  narrow: boolean;
};

const listeners = new Set<() => void>();

let cachedSnapshot: ExperienceCapability | null = null;
let cachedMediaKey: MediaPolicyKey | null = null;
let detectInvocationCount = 0;
let mediaSubscriptionCount = 0;
let detachMediaListeners: (() => void) | null = null;

function readMediaPolicy(): MediaPolicy {
  return {
    reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches,
    coarse: window.matchMedia("(pointer: coarse)").matches,
    narrow: window.matchMedia("(max-width: 900px)").matches,
  };
}

function mediaKeyFromPolicy(policy: MediaPolicy): MediaPolicyKey {
  return `${policy.reducedMotion ? 1 : 0}|${policy.coarse ? 1 : 0}|${policy.narrow ? 1 : 0}`;
}

function probeWebGlContext(): boolean {
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: true }) ||
      canvas.getContext("webgl", { failIfMajorPerformanceCaveat: true });
    return Boolean(gl);
  } catch {
    return false;
  }
}

/**
 * Pure policy → capability mapping (no DOM). Used by detection and verification.
 */
export function resolveExperienceCapability(
  policy: MediaPolicy,
  options: { allowMobile3d: boolean; hasWebGl: boolean },
): ExperienceCapability {
  if (policy.reducedMotion) return "reduced-motion";
  if ((policy.coarse || policy.narrow) && !options.allowMobile3d) {
    return "mobile-policy";
  }
  return options.hasWebGl ? "supported" : "no-webgl";
}

function computeCapability(allowMobile3d: boolean): ExperienceCapability {
  detectInvocationCount += 1;
  const policy = readMediaPolicy();

  if (
    policy.reducedMotion ||
    ((policy.coarse || policy.narrow) && !allowMobile3d)
  ) {
    return resolveExperienceCapability(policy, {
      allowMobile3d,
      hasWebGl: false,
    });
  }

  return resolveExperienceCapability(policy, {
    allowMobile3d,
    hasWebGl: probeWebGlContext(),
  });
}

function refreshCache(force: boolean): ExperienceCapability {
  if (typeof window === "undefined") {
    return EXPERIENCE_CAPABILITY_SERVER_SNAPSHOT;
  }

  const policy = readMediaPolicy();
  const key = mediaKeyFromPolicy(policy);

  if (!force && cachedSnapshot !== null && cachedMediaKey === key) {
    return cachedSnapshot;
  }

  cachedMediaKey = key;
  cachedSnapshot = computeCapability(false);
  return cachedSnapshot;
}

function emitIfChanged(
  previous: ExperienceCapability | null,
  next: ExperienceCapability,
) {
  if (previous === null) return;
  if (Object.is(previous, next)) return;
  listeners.forEach((listener) => listener());
}

function attachSharedMediaListeners() {
  const queries = [
    window.matchMedia("(pointer: coarse)"),
    window.matchMedia("(max-width: 900px)"),
    window.matchMedia("(prefers-reduced-motion: reduce)"),
  ];

  const onChange = () => {
    const previous = cachedSnapshot;
    cachedSnapshot = null;
    cachedMediaKey = null;
    const next = refreshCache(true);
    emitIfChanged(previous, next);
  };

  queries.forEach((query) => query.addEventListener("change", onChange));
  return () => {
    queries.forEach((query) => query.removeEventListener("change", onChange));
  };
}

/** Client getSnapshot — stable primitive until media policy changes. */
export function getExperienceCapabilitySnapshot(): ExperienceCapability {
  return refreshCache(false);
}

/** Server getServerSnapshot — always the same primitive value. */
export function getExperienceCapabilityServerSnapshot(): ExperienceCapability {
  return EXPERIENCE_CAPABILITY_SERVER_SNAPSHOT;
}

/**
 * Subscribe to capability changes. Media listeners are shared; subscribers are
 * notified only when the primitive snapshot value actually changes.
 */
export function subscribeExperienceCapability(
  onStoreChange: () => void,
): () => void {
  listeners.add(onStoreChange);

  if (typeof window !== "undefined") {
    mediaSubscriptionCount += 1;
    if (mediaSubscriptionCount === 1) {
      refreshCache(false);
      detachMediaListeners = attachSharedMediaListeners();
    }
  }

  return () => {
    listeners.delete(onStoreChange);
    if (typeof window === "undefined") return;

    mediaSubscriptionCount = Math.max(0, mediaSubscriptionCount - 1);
    if (mediaSubscriptionCount === 0 && detachMediaListeners) {
      detachMediaListeners();
      detachMediaListeners = null;
    }
  };
}

export function experienceCapabilityToSupport(
  capability: ExperienceCapability,
): WebGlSupport {
  if (capability === "supported") return { supported: true };
  return { supported: false, reason: capability };
}

export function detectWebGlSupport(options?: {
  allowMobile3d?: boolean;
}): WebGlSupport {
  if (typeof window === "undefined") {
    return experienceCapabilityToSupport(EXPERIENCE_CAPABILITY_SERVER_SNAPSHOT);
  }

  const allowMobile3d = Boolean(options?.allowMobile3d);
  if (!allowMobile3d) {
    return experienceCapabilityToSupport(refreshCache(false));
  }

  return experienceCapabilityToSupport(computeCapability(true));
}

/** Product Lab 3D: desktop-class devices only for this package. */
export function canEnableProductLab3d() {
  return getExperienceCapabilitySnapshot() === "supported";
}

/** Verification helpers — not used by UI rendering. */
export function getExperienceCapabilityDetectCount() {
  return detectInvocationCount;
}

export function resetExperienceCapabilityStoreForVerification() {
  cachedSnapshot = null;
  cachedMediaKey = null;
  detectInvocationCount = 0;
  listeners.clear();
  mediaSubscriptionCount = 0;
  if (detachMediaListeners) {
    detachMediaListeners();
    detachMediaListeners = null;
  }
}
