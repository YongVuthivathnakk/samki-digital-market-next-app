'use client';

import { useState } from 'react';
import Image from 'next/image';

interface ProductImageProps {
  src: string;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  className?: string;
  sizes?: string;
  priority?: boolean;
}

/**
 * Smart product image with automatic fallback.
 * If the local image fails to load, shows a styled placeholder.
 */
export default function ProductImage({
  src,
  alt,
  fill = true,
  width,
  height,
  className = '',
  sizes,
  priority,
}: ProductImageProps) {
  const [hasError, setHasError] = useState(false);

  const placeholderUrl = `https://placehold.co/600x600/F5F7F2/9CAF88?text=${encodeURIComponent(alt.split(' ').slice(0, 2).join('+'))}`;
  const imgSrc = hasError ? placeholderUrl : src;

  const shared = {
    alt,
    className,
    priority,
    ...(hasError
      ? { unoptimized: true as const }
      : { onError: () => setHasError(true) }),
  };

  if (fill) {
    return <Image src={imgSrc} fill sizes={sizes} {...shared} />;
  }

  return (
    <Image
      src={imgSrc}
      width={width || 600}
      height={height || 600}
      {...shared}
    />
  );
}
