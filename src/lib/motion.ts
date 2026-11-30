export const MOTION_EASE = [0.22, 1, 0.36, 1] as const;

export const MOTION_DURATION = {
  micro: 0.2,
  component: 0.42,
  section: 0.65,
} as const;

export const MOTION_SPRING = {
  stiffness: 340,
  damping: 32,
  mass: 0.85,
} as const;
