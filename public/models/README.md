# 3D models — Öz Alüminyum Experience

## Current status

- `showroom-pavilion.glb` — **not present yet**. The runtime uses `TemporaryPavilion` (procedural architectural stand-in) until this file is added.
- `products/aluminum-window.glb` — reserved for a later Product Lab package.

## Loader / Draco behavior (implemented)

Runtime loading is configured in `lib/experience/config.ts` (`EXPERIENCE_MODEL`):

| Setting | Value | Behavior |
|---------|--------|----------|
| `pavilionGlb` | `/models/showroom-pavilion.glb` | Replaceable path; no scene rewrite required |
| `draco` | `true` | Passed to Drei `useGLTF(url, draco)`. Enables Draco via Google CDN decoders (`https://www.gstatic.com/draco/v1/decoders/`). Decoder scripts are fetched **only when the GLB is Draco-compressed**. |

To self-host decoder binaries, set `EXPERIENCE_MODEL.draco` to a string path (e.g. `"/draco/"`) containing the Draco wasm/js files.

Non-Draco GLBs still load; the Draco loader is registered but unused for uncompressed meshes.

## Target: `showroom-pavilion.glb`

| Spec | Recommendation |
|------|----------------|
| Format | glTF 2.0 binary (`.glb`) |
| Compression | Draco mesh compression (supported by current loader config) |
| Size | ideally 3–5 MB (hard ceiling ~8 MB for MVP) |
| Origin | Y-up, meters, model centered near origin |
| Content | Single architectural pavilion / glazed showroom volume |
| Materials | Separate aluminum (metalness high), glass (transmission or transparent), matte stone/plaster |
| Pivot | Ground at y=0; facade facing +Z preferred |
| License | Commercial use allowed; keep license note in this folder |

## Blender workflow

1. Open / create pavilion in Blender.
2. Apply scale/rotation; origin to geometry; ground on Z-up Blender → export Y-up glTF.
3. Export glTF Binary with Draco (optional but recommended).
4. Place file at `public/models/showroom-pavilion.glb`.
5. No React rewrite required — `PavilionModel` probes this path, loads via `useGLTF` with Draco enabled, and falls back to the temporary pavilion if the file is missing or fails to decode.

## Temporary pavilion note

The temporary scene is an **engineering placeholder**, not a finished art-direction model. Replace with a licensed or custom GLB before calling the experience “visually complete”.

## Resource lifecycle constraint

`PavilionModel` clones the loaded scene once for mounting. Three.js `clone()` shares geometries and materials with the Drei/useGLTF cache. Do not dispose those shared resources on unmount; clear the loader cache explicitly (`useGLTF.clear(path)`) only when intentionally evicting the asset.
