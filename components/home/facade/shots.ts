export type Shot = {
  from: [number, number, number];
  to: [number, number, number];
};

/** Camera frames in metres. Front of the building faces +Z. */
export const facadeShots: Record<string, Shot> = {
  overview: { from: [12.8, 7.8, 17.2], to: [0.2, 4.4, 0.4] },
  "giydirme-cephe": { from: [-6.2, 7.6, 14.2], to: [-3.8, 6.4, 4.2] },
  kompozit: { from: [8.2, 9.4, 13.6], to: [3.2, 7.9, 4.4] },
  pencere: { from: [6.6, 8.6, 12.2], to: [3.1, 7.5, 4.5] },
  surme: { from: [1.4, 5.8, 13.2], to: [-0.2, 4.6, 4.8] },
  korkuluk: { from: [2.8, 5.4, 13.4], to: [0.2, 4.15, 5.6] },
  "kis-bahcesi": { from: [12.6, 6.6, 14.2], to: [6.6, 5.0, 5.6] },
  vitrin: { from: [1.8, 3.2, 13.4], to: [-0.4, 1.6, 4.6] },
};
