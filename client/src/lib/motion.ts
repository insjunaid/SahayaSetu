import { stagger, type Transition, type Variants } from 'framer-motion';

export const CALM_EASE: Transition = {
  duration: 0.25,
  ease: 'easeOut',
};

export const REDUCED_EASE: Transition = {
  duration: 0.15,
  ease: 'linear',
};

export function getPageVariants(reducedMotion: boolean): Variants {
  if (reducedMotion) {
    return {
      initial: { opacity: 0 },
      animate: { opacity: 1, transition: REDUCED_EASE },
      exit: { opacity: 0, transition: REDUCED_EASE },
    };
  }

  return {
    initial: { opacity: 0, y: 8 },
    animate: { opacity: 1, y: 0, transition: CALM_EASE },
    exit: { opacity: 0, y: -4, transition: REDUCED_EASE },
  };
}

export function getStaggerContainerVariants(reducedMotion: boolean): Variants {
  return {
    hidden: {},
    visible: {
      transition: {
        delayChildren: reducedMotion ? 0 : stagger(0.04),
      },
    },
  };
}

export function getStaggerItemVariants(reducedMotion: boolean): Variants {
  if (reducedMotion) {
    return {
      hidden: { opacity: 0 },
      visible: { opacity: 1, transition: REDUCED_EASE },
    };
  }

  return {
    hidden: { opacity: 0, y: 8 },
    visible: { opacity: 1, y: 0, transition: CALM_EASE },
  };
}

export function getCardInteractionProps(reducedMotion: boolean) {
  if (reducedMotion) {
    return {};
  }

  return {
    whileHover: { y: -4 },
    whileTap: { scale: 0.98 },
    transition: { duration: 0.18, ease: 'easeOut' as const },
  };
}
