export function zscoreAnomalies(values: number[], threshold = 2.0): { index: number; value: number; z: number }[] {
  const n = values.length;
  if (n === 0) return [];
  const mean = values.reduce((a, b) => a + b, 0) / n;
  const std = Math.sqrt(values.reduce((s, v) => s + Math.pow(v - mean, 2), 0) / n) || 1;
  const out: { index: number; value: number; z: number }[] = [];
  values.forEach((v, i) => {
    const z = (v - mean) / std;
    if (Math.abs(z) >= threshold) out.push({ index: i, value: v, z });
  });
  return out;
}
