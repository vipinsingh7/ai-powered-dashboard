// Simple exponential smoothing forecast (single alpha)
export function simpleExponentialSmoothing(data: number[], alpha = 0.4, horizon = 7): number[] {
  if (data.length === 0) return [];
  let level = data[0];
  for (let i = 1; i < data.length; i++) {
    level = alpha * data[i] + (1 - alpha) * level;
  }
  // naive: forecast equals last level for all horizons
  return Array.from({ length: horizon }, () => Math.round(level));
}
