/** 0.9737 becomes "97.4%". A probability is never rounded up to "100.0%". */
export function formatPercent(value: number): string {
  if (value < 1 && value > 0.999) return '>99.9%'
  return `${(value * 100).toFixed(1)}%`
}
