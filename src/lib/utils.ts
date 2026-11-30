export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}

export function wrapCircularOffset(index: number, active: number, length: number): number {
  if (length <= 0) return 0;
  let diff = (index - active) % length;
  if (diff > length / 2) diff -= length;
  if (diff < -length / 2) diff += length;
  return diff;
}
