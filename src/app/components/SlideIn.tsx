"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

type Direction = "left" | "right" | "up";

interface SlideInProps {
  children: React.ReactNode;
  from?: Direction;
  delay?: number;
  className?: string;
}

export default function SlideIn({
  children,
  from = "left",
  delay = 0,
  className,
}: SlideInProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });

  // Offsets menores para não causar overflow horizontal no mobile
  const x = from === "left" ? -40 : from === "right" ? 40 : 0;
  const y = from === "up" ? 35 : 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x, y, filter: "blur(4px)" }}
      animate={
        isInView ? { opacity: 1, x: 0, y: 0, filter: "blur(0px)" } : {}
      }
      transition={{ duration: 0.65, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
