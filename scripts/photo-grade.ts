/**
 * The Figma photo grade, baked into the WebP files by `pnpm images`.
 *
 * Figma applies one set of image adjustments to every photo (saturation −0.22,
 * temperature +0.06, contrast −0.04, highlights −0.12, shadows +0.10). Figma
 * doesn't publish those formulas, so this is a fitted equivalent: for each
 * output channel, a cubic polynomial in the source (r, g, b), 0–1 sRGB.
 *
 * Fitted 2026-11-28 by least squares on six Figma exports of graded image
 * nodes (Villa Aranya, Terrace House, Kanak Offices, Studio Pavilion heroes,
 * the d01 brief deliverable, the Aranya court) against the same raw files
 * cover-cropped. Held-out check (studio interior, 1440×640): mean colour
 * within 0.1 of Figma per channel, mean absolute error 1.75/255 (raw: 4.38).
 */

/** Term order: 1, then for degree 1–3: rⁱ·gʲ·bᵏ with i, then j, ascending. */
const COEF: readonly (readonly number[])[] = [
  [
    -0.000453, 0.09167, 0.20868, 0.828951, 0.068115, -0.127957, 0.254865,
    -0.262775, -0.784275, 0.471351, 0.043001, -0.240893, 0.321771, 0.009172,
    0.041839, -0.13154, -0.271299, 0.280107, 0.642016, -0.451277,
  ],
  [
    -0.00327, 0.073785, 1.015155, 0.034305, 0.036766, -0.21037, 0.071057,
    -0.111668, -0.431049, 0.271451, 0.024019, -0.19982, 0.447307, -0.29778,
    0.073209, -0.292801, 0.649376, 0.231518, -0.306295, -0.08959,
  ],
  [
    -0.004857, 0.772465, 0.269344, 0.041558, 0.895861, -1.615151, 0.626537,
    -0.102956, -0.414976, 0.302917, -0.01718, -1.114092, 1.46821, -0.173232,
    0.429248, 0.132423, -0.576453, -0.252939, 0.545048, -0.236165,
  ],
];

/** Exponents (r, g, b) per term, matching COEF. */
const TERMS: [number, number, number][] = [[0, 0, 0]];
for (let d = 1; d <= 3; d++)
  for (let i = 0; i <= d; i++)
    for (let j = 0; j <= d - i; j++) TERMS.push([i, j, d - i - j]);

/** 33³ lookup table, built once; pixels are graded by trilinear lookup. */
const N = 33;
const LUT = (() => {
  const lut = new Float32Array(N * N * N * 3);
  const f = new Float64Array(TERMS.length);
  for (let ri = 0; ri < N; ri++)
    for (let gi = 0; gi < N; gi++)
      for (let bi = 0; bi < N; bi++) {
        const r = ri / (N - 1);
        const g = gi / (N - 1);
        const b = bi / (N - 1);
        TERMS.forEach(([i, j, k], t) => (f[t] = r ** i * g ** j * b ** k));
        const o = ((ri * N + gi) * N + bi) * 3;
        for (let c = 0; c < 3; c++) {
          let v = 0;
          for (let t = 0; t < f.length; t++) v += COEF[c][t] * f[t];
          lut[o + c] = Math.min(1, Math.max(0, v));
        }
      }
  return lut;
})();

/** Grades interleaved 8-bit pixels in place (3 or 4 channels; alpha kept). */
export function gradePixels(data: Uint8Array | Buffer, channels: number) {
  const s = (N - 1) / 255;
  for (let p = 0; p < data.length; p += channels) {
    const x = data[p] * s;
    const y = data[p + 1] * s;
    const z = data[p + 2] * s;
    const x0 = Math.min(N - 2, Math.floor(x));
    const y0 = Math.min(N - 2, Math.floor(y));
    const z0 = Math.min(N - 2, Math.floor(z));
    const fx = x - x0;
    const fy = y - y0;
    const fz = z - z0;
    for (let c = 0; c < 3; c++) {
      const at = (a: number, b: number, d: number) =>
        LUT[(((x0 + a) * N + (y0 + b)) * N + (z0 + d)) * 3 + c];
      const v =
        (1 - fx) *
          ((1 - fy) * ((1 - fz) * at(0, 0, 0) + fz * at(0, 0, 1)) +
            fy * ((1 - fz) * at(0, 1, 0) + fz * at(0, 1, 1))) +
        fx *
          ((1 - fy) * ((1 - fz) * at(1, 0, 0) + fz * at(1, 0, 1)) +
            fy * ((1 - fz) * at(1, 1, 0) + fz * at(1, 1, 1)));
      data[p + c] = Math.round(v * 255);
    }
  }
}

/**
 * Which public images carry the grade. Figma leaves drawings, team portraits
 * and the 404 drawing ungraded (checked on the Design page, 2026-11-28).
 */
export const isGraded = (src: string) =>
  !/^\/images\/(team|drawings|not-found)\//.test(src) &&
  !src.endsWith("/a1-drawing.webp");
