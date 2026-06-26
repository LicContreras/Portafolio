import type { TransitionAnimation } from "astro:transitions";

const easing = "cubic-bezier(0.22, 1, 0.36, 1)";

/** Transición de contenido entre rutas (keyframes en global.css). */
export const pageTransition: TransitionAnimation = {
  forwards: {
    old: [{ name: "page-main-out", duration: "0.3s", easing: "ease-in", fillMode: "both" }],
    new: [{ name: "page-main-in", duration: "0.4s", easing, fillMode: "both" }],
  },
  backwards: {
    old: [{ name: "page-main-out", duration: "0.3s", easing: "ease-in", fillMode: "both" }],
    new: [{ name: "page-main-in", duration: "0.4s", easing, fillMode: "both" }],
  },
};
