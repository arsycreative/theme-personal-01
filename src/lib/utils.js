import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// Enhanced Animation Presets with Better Easing
const smoothEasing = [0.25, 0.4, 0.25, 1];
const springEasing = [0.34, 1.56, 0.64, 1];
const gentleEasing = [0.25, 0.1, 0.25, 1];

export const fadeInUp = {
  initial: {
    opacity: 0,
    y: 40,
    filter: "blur(6px)",
  },
  animate: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
  },
  transition: {
    duration: 0.8,
    ease: smoothEasing,
  },
};

export const fadeInDown = {
  initial: {
    opacity: 0,
    y: -40,
    filter: "blur(6px)",
  },
  animate: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
  },
  transition: {
    duration: 0.8,
    ease: smoothEasing,
  },
};

export const fadeInLeft = {
  initial: {
    opacity: 0,
    x: -40,
    filter: "blur(6px)",
  },
  animate: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
  },
  transition: {
    duration: 0.8,
    ease: smoothEasing,
  },
};

export const fadeInRight = {
  initial: {
    opacity: 0,
    x: 40,
    filter: "blur(6px)",
  },
  animate: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
  },
  transition: {
    duration: 0.8,
    ease: smoothEasing,
  },
};

export const scaleIn = {
  initial: {
    opacity: 0,
    scale: 0.8,
    filter: "blur(6px)",
  },
  animate: {
    opacity: 1,
    scale: 1,
    filter: "blur(0px)",
  },
  transition: {
    duration: 0.6,
    ease: springEasing,
  },
};

export const slideInUp = {
  initial: {
    opacity: 0,
    y: 100,
    scale: 0.95,
  },
  animate: {
    opacity: 1,
    y: 0,
    scale: 1,
  },
  transition: {
    duration: 0.8,
    ease: smoothEasing,
  },
};

export const staggerContainer = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
      ease: smoothEasing,
    },
  },
};

export const staggerFast = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
      ease: smoothEasing,
    },
  },
};

export const staggerSlow = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.25,
      delayChildren: 0.2,
      ease: smoothEasing,
    },
  },
};

// Enhanced Hover Animations
export const hoverScale = {
  whileHover: {
    scale: 1.05,
    transition: {
      type: "spring",
      stiffness: 400,
      damping: 17,
    },
  },
  whileTap: {
    scale: 0.95,
    transition: {
      type: "spring",
      stiffness: 400,
      damping: 17,
    },
  },
};

export const hoverLift = {
  whileHover: {
    y: -8,
    scale: 1.02,
    boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
    transition: {
      type: "spring",
      stiffness: 400,
      damping: 17,
    },
  },
  whileTap: {
    y: -2,
    scale: 0.98,
    transition: {
      type: "spring",
      stiffness: 400,
      damping: 17,
    },
  },
};

export const hoverGlow = {
  whileHover: {
    boxShadow: [
      "0 0 0 rgba(139, 92, 246, 0)",
      "0 0 20px rgba(139, 92, 246, 0.3)",
      "0 0 40px rgba(139, 92, 246, 0.2)",
    ],
    transition: { duration: 0.3 },
  },
};

// Page Transition Variants
export const pageTransition = {
  initial: {
    opacity: 0,
    y: 20,
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: smoothEasing,
    },
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: {
      duration: 0.4,
      ease: smoothEasing,
    },
  },
};

// Text Animation Utilities
export const textVariants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: smoothEasing,
    },
  },
};

export const letterAnimation = {
  hidden: {
    opacity: 0,
    y: 50,
    rotateX: -90,
  },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: {
      duration: 0.8,
      ease: springEasing,
    },
  },
};

// Utility Functions
export const smoothScrollTo = (elementId, offset = 80) => {
  const element = document.getElementById(elementId);
  if (element) {
    const elementPosition =
      element.getBoundingClientRect().top + window.pageYOffset;
    const offsetPosition = elementPosition - offset;

    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth",
    });
  }
};

export const getRandomFloat = (min, max) => {
  return Math.random() * (max - min) + min;
};

export const getRandomInt = (min, max) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

// Animation Timing Utilities
export const animationTimings = {
  instant: 0.1,
  fast: 0.3,
  medium: 0.6,
  slow: 0.8,
  slower: 1.2,
};

// Responsive Animation Utilities
export const getResponsiveAnimation = (isMobile) => {
  return {
    duration: isMobile ? 0.4 : 0.8,
    ease: smoothEasing,
  };
};
