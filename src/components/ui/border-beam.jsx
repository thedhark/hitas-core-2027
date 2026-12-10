import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

export function BorderBeam({
  className,
  size = 64,
  duration = 6,
  delay = 0,
  colorFrom = '#38bdf8',
  colorTo = '#818cf8',
  borderWidth = 1.5
}) {
  return (
    <div
      style={{ '--border-beam-width': `${borderWidth}px` }}
      className={cn(
        'pointer-events-none absolute inset-0 rounded-[inherit] border-[length:var(--border-beam-width)] border-transparent [mask-clip:padding-box,border-box] [mask-composite:intersect] [mask-image:linear-gradient(transparent,transparent),linear-gradient(#000,#000)]',
        className
      )}
    >
      <motion.div
        className="absolute aspect-square bg-gradient-to-l from-[var(--color-from)] via-[var(--color-to)] to-transparent"
        style={{
          width: size,
          offsetPath: `rect(0 auto auto 0 round ${size}px)`,
          '--color-from': colorFrom,
          '--color-to': colorTo
        }}
        initial={{ offsetDistance: '0%' }}
        animate={{ offsetDistance: ['0%', '100%'] }}
        transition={{
          repeat: Infinity,
          ease: 'linear',
          duration,
          delay: -delay
        }}
      />
    </div>
  );
}
