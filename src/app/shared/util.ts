import { Gradient } from '../content/models';

/** Turns a [from, to] pair into a CSS diagonal gradient. */
export function gradient(g: Gradient, angle = 135): string {
  return `linear-gradient(${angle}deg, ${g[0]}, ${g[1]})`;
}
