import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

export function BlurText({
  text = '',
  className = '',
  delay = 0.05,
  duration = 0.45
}) {
  const words = text.split(' ');

  return (
    <span className={cn('inline-flex flex-wrap gap-x-[0.26em]', className)}>
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          initial={{ filter: 'blur(8px)', opacity: 0, y: 8 }}
          animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
          transition={{
            duration,
            delay: idx * delay,
            ease: [0.22, 1, 0.36, 1]
          }}
          className="inline-block will-change-[transform,filter,opacity]"
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}
