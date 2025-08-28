"use client";
import { motion, useScroll } from "framer-motion";
import { useEffect } from "react";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const unsub = scrollYProgress.onChange((v) =>
      console.log("scroll progress:", v)
    );
    return () => unsub();
  }, [scrollYProgress]);

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 to-pink-500 pointer-events-none z-[60]"
      style={{
        scaleX: scrollYProgress,
        transformOrigin: "0 0",
        willChange: "transform",
      }}
    />
  );
}
