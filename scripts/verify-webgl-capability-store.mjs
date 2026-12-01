/**
 * Focused regression checks for the experience capability store.
 * Run: node --experimental-strip-types scripts/verify-webgl-capability-store.mjs
 */

import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const moduleHref = `${pathToFileURL(path.join(root, "lib", "experience", "webgl.ts")).href}?t=${Date.now()}`;

function mockMatchMedia(initial) {
  const state = { ...initial };
  const listeners = new Map();

  globalThis.window.matchMedia = (query) => {
    const getMatches = () => {
      if (query.includes("prefers-reduced-motion")) return state.reducedMotion;
      if (query.includes("pointer: coarse")) return state.coarse;
      if (query.includes("max-width: 900px")) return state.narrow;
      return false;
    };

    return {
      get matches() {
        return getMatches();
      },
      media: query,
      addEventListener: (_type, cb) => {
        const set = listeners.get(query) || new Set();
        set.add(cb);
        listeners.set(query, set);
      },
      removeEventListener: (_type, cb) => {
        listeners.get(query)?.delete(cb);
      },
    };
  };

  return {
    set(next) {
      Object.assign(state, next);
      for (const set of listeners.values()) {
        for (const cb of set) cb();
      }
    },
  };
}

async function main() {
  globalThis.window = globalThis;
  globalThis.document = {
    createElement: () => ({
      getContext: () => ({}),
    }),
  };

  const media = mockMatchMedia({
    reducedMotion: false,
    coarse: false,
    narrow: true,
  });

  const store = await import(moduleHref);

  store.resetExperienceCapabilityStoreForVerification();

  const ssrA = store.getExperienceCapabilityServerSnapshot();
  const ssrB = store.getExperienceCapabilityServerSnapshot();
  assert.equal(ssrA, "no-webgl");
  assert.ok(Object.is(ssrA, ssrB));

  assert.equal(
    store.resolveExperienceCapability(
      { reducedMotion: true, coarse: false, narrow: false },
      { allowMobile3d: false, hasWebGl: true },
    ),
    "reduced-motion",
  );
  assert.equal(
    store.resolveExperienceCapability(
      { reducedMotion: false, coarse: false, narrow: true },
      { allowMobile3d: false, hasWebGl: true },
    ),
    "mobile-policy",
  );
  assert.equal(
    store.resolveExperienceCapability(
      { reducedMotion: false, coarse: false, narrow: false },
      { allowMobile3d: false, hasWebGl: true },
    ),
    "supported",
  );

  const first = store.getExperienceCapabilitySnapshot();
  assert.equal(first, "mobile-policy");
  const detectsAfterFirst = store.getExperienceCapabilityDetectCount();
  const second = store.getExperienceCapabilitySnapshot();
  assert.ok(Object.is(first, second));
  assert.equal(store.getExperienceCapabilityDetectCount(), detectsAfterFirst);

  let notifications = 0;
  const unsubscribe = store.subscribeExperienceCapability(() => {
    notifications += 1;
  });

  media.set({
    reducedMotion: false,
    coarse: false,
    narrow: true,
  });
  assert.equal(notifications, 0);

  media.set({
    reducedMotion: false,
    coarse: false,
    narrow: false,
  });
  assert.equal(store.getExperienceCapabilitySnapshot(), "supported");
  assert.equal(notifications, 1);

  media.set({
    reducedMotion: false,
    coarse: false,
    narrow: false,
  });
  assert.equal(notifications, 1);

  media.set({
    reducedMotion: true,
    coarse: false,
    narrow: false,
  });
  assert.equal(store.getExperienceCapabilitySnapshot(), "reduced-motion");
  assert.equal(notifications, 2);

  unsubscribe();
  store.resetExperienceCapabilityStoreForVerification();

  console.log("verify-webgl-capability-store: OK");
}

main().catch((error) => {
  console.error("verify-webgl-capability-store: FAIL");
  console.error(error);
  process.exit(1);
});
