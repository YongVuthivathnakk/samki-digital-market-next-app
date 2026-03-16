'use client';

import { useState, useEffect } from 'react';

/**
 * Animated counter that increments from 0 to `end` using
 * ease-out-quart deceleration. Starts counting when `run` is true.
 */
export function useAnimatedCounter(end: number, run: boolean, duration = 1600): number {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!run) return;

    let frame: number;
    const start = performance.now();

    function tick(now: number) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // ease-out-quart for smooth deceleration
      const eased = 1 - Math.pow(1 - progress, 4);
      setCount(Math.round(eased * end));
      if (progress < 1) frame = requestAnimationFrame(tick);
    }

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [end, run, duration]);

  return count;
}
