/**
 * The delta of a frame. The list needs a delta other than 0 for each frame.
 */
export function getFrameDelta(deltas: readonly number[], frame: number): number | undefined {
  return deltas[frame] || undefined
}
