"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useSpring, useTransform } from "framer-motion";

interface AnimatedNumberProps {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  className?: string;
  duration?: number;
}

export function AnimatedNumber({
  value,
  prefix = "",
  suffix = "",
  decimals = 2,
  className = "",
  duration = 0.6,
}: AnimatedNumberProps) {
  const spring = useSpring(0, {
    stiffness: 100,
    damping: 20,
    duration,
  });

  const display = useTransform(spring, (latest) =>
    `${prefix}${latest.toFixed(decimals)}${suffix}`
  );

  const [displayValue, setDisplayValue] = useState(
    `${prefix}${value.toFixed(decimals)}${suffix}`
  );

  useEffect(() => {
    spring.set(value);
    const unsubscribe = display.on("change", (v) => setDisplayValue(v));
    return unsubscribe;
  }, [value, spring, display]);

  return (
    <motion.span className={className} key="animated-number">
      {displayValue}
    </motion.span>
  );
}

interface SlideNumberProps {
  value: number;
  className?: string;
}

export function SlideNumber({ value, className = "" }: SlideNumberProps) {
  const [prev, setPrev] = useState(value);
  const [direction, setDirection] = useState(0);

  useEffect(() => {
    if (value !== prev) {
      setDirection(value > prev ? 1 : -1);
      setPrev(value);
    }
  }, [value, prev]);

  return (
    <div
      className={`relative overflow-hidden inline-flex items-center justify-center ${className}`}
      style={{ width: "2ch", height: "1.4em" }}
    >
      <motion.span
        key={value}
        initial={{ y: direction * 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -direction * 20, opacity: 0 }}
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 25,
        }}
        className="absolute inset-0 flex items-center justify-center font-semibold"
      >
        {value}
      </motion.span>
    </div>
  );
}
