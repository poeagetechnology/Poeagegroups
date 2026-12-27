// Shared answers to "may this animate?" so every component behaves the same way.
export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
export const finePointer = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches
export const scrollBehavior = () => (reducedMotion() ? 'auto' : 'smooth')
