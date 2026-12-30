/**
 * The delta of a frame. The list needs a delta other than 0 for each frame.
 * @requires Number.isSafeInteger(frame) && 0 <= frame && frame < deltas.length
 * @ensures given: deltas[frame] === 0 || Number.isNaN(deltas[frame]) || result === deltas[frame]
 */
export function getFrameDelta(deltas: readonly number[], frame: number): number | undefined {
  return deltas[frame] || undefined
}
