export type WebGlSupport = {
  supported: boolean;
  reason?: "no-webgl" | "reduced-motion" | "mobile-policy";
};

export function detectWebGlSupport(options?: {
  allowMobile3d?: boolean;
}): WebGlSupport {
  if (typeof window === "undefined") {
    return { supported: false, reason: "no-webgl" };
  }

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return { supported: false, reason: "reduced-motion" };
  }

  const coarse = window.matchMedia("(pointer: coarse)").matches;
  const narrow = window.matchMedia("(max-width: 900px)").matches;
  if ((coarse || narrow) && !options?.allowMobile3d) {
    return { supported: false, reason: "mobile-policy" };
  }

  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: true }) ||
      canvas.getContext("webgl", { failIfMajorPerformanceCaveat: true });
    if (!gl) return { supported: false, reason: "no-webgl" };
    return { supported: true };
  } catch {
    return { supported: false, reason: "no-webgl" };
  }
}

/** Product Lab 3D: desktop-class devices only for this package. */
export function canEnableProductLab3d() {
  return detectWebGlSupport({ allowMobile3d: false }).supported;
}
