'use client';

import React from 'react';
import { useInView } from '../../lib/hooks/useInView';

type Direction = 'up' | 'down' | 'left' | 'right' | 'none';

interface FadeInProps {
  children: React.ReactNode;
  /** Direction to animate from (default: 'up') */
  direction?: Direction;
  /** Delay in ms (default: 0) */
  delay?: number;
  /** Duration in ms (default: 700) */
  duration?: number;
  /** Travel distance in px (default: 32) */
  distance?: number;
  /** Also scale from this value (e.g. 0.96). Omit for no scale. */
  scale?: number;
  /** Additional className */
  className?: string;
  /** Wrapper element (default: 'div') */
  as?: keyof React.JSX.IntrinsicElements;
}

function getInitialTransform(direction: Direction, distance: number, scale?: number) {
  const s = scale ? ` scale(${scale})` : '';
  switch (direction) {
    case 'up':    return `translateY(${distance}px)${s}`;
    case 'down':  return `translateY(-${distance}px)${s}`;
    case 'left':  return `translateX(-${distance}px)${s}`;
    case 'right': return `translateX(${distance}px)${s}`;
    case 'none':  return scale ? `scale(${scale})` : 'none';
  }
}

// Spring-like easing: fast start, gentle overshoot feel
const EASING = 'cubic-bezier(0.16, 1, 0.3, 1)';

export default function FadeIn({
  children,
  direction = 'up',
  delay = 0,
  duration = 700,
  distance = 32,
  scale,
  className = '',
  as: Tag = 'div',
}: FadeInProps) {
  const { ref, inView } = useInView({ threshold: 0.08, rootMargin: '0px 0px -50px 0px' });

  const Component = Tag as React.ElementType;
  const initialTransform = getInitialTransform(direction, distance, scale);

  return (
    <Component
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0) translateX(0) scale(1)' : initialTransform,
        transition: `opacity ${duration * 0.65}ms ${EASING} ${delay}ms, transform ${duration}ms ${EASING} ${delay}ms`,
      }}
    >
      {children}
    </Component>
  );
}
