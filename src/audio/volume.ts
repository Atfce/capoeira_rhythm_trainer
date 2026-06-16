export function volumeToGain(volume: number): number {
  if (volume <= 0) return 0
  const minDb = -48
  const maxDb = 0
  const db = minDb + (volume / 100) * (maxDb - minDb)
  return Math.pow(10, db / 20)
}
