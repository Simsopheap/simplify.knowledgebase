/**
 * LESS MOTION: the visitor's device asks for it, and it is not a phone. On a phone the motion always plays (user,
 * 2026-12-23). A phone: narrower than 768 px, or lower than 500 px when held sideways. Same condition as in styles.css.
 */
export function lessMotion(): boolean {
  return matchMedia('(prefers-reduced-motion: reduce) and (min-width: 768px) and (min-height: 500px)').matches;
}
