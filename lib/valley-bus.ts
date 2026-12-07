/** Tiny channel between the WebGL valley and the rest of the page. */
type Listener = () => void;

let ready = false;
let liftListener: Listener | null = null;
let pendingLift = false;
let lastLiftAt = Number.NEGATIVE_INFINITY;
const readyListeners = new Set<() => void>();

export function markValleyReady() {
  if (ready) return;
  ready = true;
  readyListeners.forEach((fn) => fn());
  readyListeners.clear();
}

export function onValleyReady(fn: () => void) {
  if (ready) fn();
  else readyListeners.add(fn);
  return () => { readyListeners.delete(fn); };
}

export function setLiftListener(fn: Listener | null) {
  liftListener = fn;
  if (fn && pendingLift) {
    pendingLift = false;
    fn();
  }
}

export function liftValley() {
  const now = Date.now();
  if (now - lastLiftAt < 350) return;
  lastLiftAt = now;
  if (liftListener) liftListener();
  else pendingLift = true;
}
