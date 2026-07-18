import type { Variants } from "framer-motion";
export const easePremium = [0.16, 1, 0.3, 1] as const;
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: easePremium } },
};
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6, ease: easePremium } },
};
export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: easePremium } },
};
export function staggerContainer(stagger = 0.12, delayChildren = 0) {
  return {
    hidden: {},
    visible: { transition: { staggerChildren: stagger, delayChildren } },
  } satisfies Variants;
}
export const revealViewport = { once: true, margin: "-80px 0px -80px 0px" };