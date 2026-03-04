'use client';

import Image from 'next/image';

interface GapsiLogoProps {
  size?: number;
}

export default function GapsiLogo({ size = 100 }: GapsiLogoProps) {
  return (
    <Image
      src="/logo.png"
      alt="Logo Gapsi"
      width={size}
      height={size}
      priority
    />
  );
}
