/** Calculations without side effects. VerifyScript checks their contracts, see VERIFYSCRIPT.md. */

export function clampDpr(min: number, max: number, target: number): number {
  return Math.min(Math.max(min, target), max)
}

/**
 * The first pixel ratio stays until it is known, which 0 means.
 */
export function getInitialDpr(initial: number, resolved: number): number {
  return initial || resolved
}

/**
 * The horizontal pointer coordinate, from -1 at the left edge to 1.
 */
export function getPointerX(offsetX: number, width: number): number {
  return (offsetX / width) * 2 - 1
}

/**
 * The vertical pointer coordinate, from 1 at the top edge to -1.
 */
export function getPointerY(offsetY: number, height: number): number {
  return -(offsetY / height) * 2 + 1
}

export function getPixelDistance(dx: number, dy: number): number {
  return Math.round(Math.sqrt(dx * dx + dy * dy))
}

/**
 * Whether a touch moved so little that it counts as a click.
 */
export function isTap(dx: number, dy: number): boolean {
  return Math.hypot(dx, dy) < 20
}

export function isClickEvent(name: string): boolean {
  return name === 'onClick' || name === 'onContextMenu' || name === 'onDoubleClick'
}

/**
 * Whether a click counts as missed. A drag does not.
 */
export function isMissedClick(isClick: boolean, hitCount: number, delta: number): boolean {
  return isClick && !hitCount && delta <= 2
}

/**
 * The id of a hit. The texts of index and instanceId have no separator.
 */
export function formatHitId(uuid: string, index: string, instanceId: string): string {
  return uuid + '/' + index + instanceId
}

/**
 * Sorts the layer with the higher priority first, and the nearer hit first within a layer.
 */
export function compareHits(aPriority: number, bPriority: number, aDistance: number, bDistance: number): number {
  return bPriority - aPriority || aDistance - bDistance
}

/**
 * Sorts subscriptions from the lowest to the highest priority.
 */
export function comparePriorities(a: number, b: number): number {
  return a - b
}

/**
 * The frames that are left to render after a request. A request for one frame replaces a larger one.
 */
export function getNextFrames(current: number, requested: number, inFrame: boolean): number {
  if (requested > 1) return Math.min(60, current + requested)
  // called from within a useFrame, it means the user wants an additional frame
  // otherwise the user needs a new frame, no need to increment further than 1
  return inFrame ? 2 : 1
}

export function countDownFrames(frames: number): number {
  return Math.max(0, frames - 1)
}

export function shouldRender(isActive: boolean, frameloop: 'always' | 'demand' | 'never', frames: number): boolean {
  return isActive && (frameloop === 'always' || frames > 0)
}

interface Frustum {
  left: number
  right: number
  top: number
  bottom: number
}

/**
 * The sides of an orthographic camera that shows one unit per pixel, with the center at 0.
 */
export function getPixelFrustum(width: number, height: number): Frustum {
  return { left: width / -2, right: width / 2, top: height / 2, bottom: height / -2 }
}

interface CanvasSize {
  width: number
  height: number
}

export function needsResize(size: CanvasSize, oldSize: CanvasSize, dpr: number, oldDpr: number): boolean {
  return size.width !== oldSize.width || size.height !== oldSize.height || dpr !== oldDpr
}

/**
 * The index at which a child goes after it is taken out of the array, so that it stands before another child.
 */
export function getMovedIndex(existing: number, before: number): number {
  return existing < before ? before - 1 : before
}

/**
 * Whether a prop such as `position-x` belongs to the prop `position`.
 */
export function isPiercedProp(other: string, prop: string): boolean {
  return other.startsWith(`${prop}-`)
}

const EVENT_REGEX = /^on(Pointer|Click|DoubleClick|ContextMenu|Wheel)/

/**
 * The name onLostPointerCapture is not one of the handlers.
 */
export function isEventProp(name: string): boolean {
  return EVENT_REGEX.test(name)
}

/**
 * Whether a dash-cased string ends with an integer
 */
export function isIndexKey(key: string): boolean {
  return /-\d+$/.test(key)
}

/**
 * Whether a texture of a built-in material holds colors. The prop matcap is missing.
 * https://github.com/mrdoob/three.js/pull/27042
 * https://github.com/mrdoob/three.js/pull/22748
 */
export function isColorMap(prop: string): boolean {
  return (
    prop === 'map' ||
    prop === 'emissiveMap' ||
    prop === 'sheenColorMap' ||
    prop === 'specularColorMap' ||
    prop === 'envMap'
  )
}

/**
 * Whether the constructor arguments of an element changed, so that its object has to be built again.
 */
export function haveArgsChanged(newArgs: readonly unknown[], oldArgs: readonly unknown[]): boolean {
  return newArgs.some((value, index) => value !== oldArgs[index])
}

/**
 * Whether the root can take an event. A disposed root stays disposed, only a closing root can be disposed,
 * and only by the latest unmount.
 */
export function canTransition(
  status: 'open' | 'closing' | 'disposed',
  event: 'use' | 'unmount' | 'dispose',
  isLatest: boolean,
): boolean {
  if (event === 'dispose') return status === 'closing' && isLatest
  return status !== 'disposed'
}

/**
 * A digit of a version 4 UUID for a random number.
 */
export function getUuidDigit(placeholder: string, random: number): number {
  const digit = (random * 16) | 0
  return placeholder === 'x' ? digit : (digit & 0x3) | 0x8
}

/**
 * The file extension for the header of a data URI, such as `data:image/png`.
 */
export function getDataUriExtension(header: string): string {
  const [, type] = header.split('/')
  return `.${type}`
}

/**
 * A single action is discrete, and a stream of events such as a movement is continuous.
 * React handles `toggle` as a discrete event, and it is `default` here.
 */
export function getEventKind(type: string): 'discrete' | 'continuous' | 'message' | 'default' {
  switch (type) {
    case 'beforetoggle':
    case 'cancel':
    case 'click':
    case 'close':
    case 'contextmenu':
    case 'copy':
    case 'cut':
    case 'auxclick':
    case 'dblclick':
    case 'dragend':
    case 'dragstart':
    case 'drop':
    case 'focusin':
    case 'focusout':
    case 'input':
    case 'invalid':
    case 'keydown':
    case 'keypress':
    case 'keyup':
    case 'mousedown':
    case 'mouseup':
    case 'paste':
    case 'pause':
    case 'play':
    case 'pointercancel':
    case 'pointerdown':
    case 'pointerup':
    case 'ratechange':
    case 'reset':
    case 'resize':
    case 'seeked':
    case 'submit':
    case 'touchcancel':
    case 'touchend':
    case 'touchstart':
    case 'volumechange':
    case 'change':
    case 'selectionchange':
    case 'compositionstart':
    case 'compositionend':
    case 'compositionupdate':
    case 'beforeinput':
    case 'blur':
    case 'fullscreenchange':
    case 'focus':
    case 'hashchange':
    case 'popstate':
    case 'select':
    case 'selectstart':
      return 'discrete'
    case 'drag':
    case 'dragenter':
    case 'dragexit':
    case 'dragleave':
    case 'dragover':
    case 'mousemove':
    case 'mouseout':
    case 'mouseover':
    case 'pointermove':
    case 'pointerout':
    case 'pointerover':
    case 'scroll':
    case 'touchmove':
    case 'wheel':
    case 'mouseenter':
    case 'mouseleave':
    case 'pointerenter':
    case 'pointerleave':
      return 'continuous'
    case 'message':
      return 'message'
    default:
      return 'default'
  }
}
