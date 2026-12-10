import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export default function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed bottom-0 inset-x-0 z-50 h-[3px] bg-slate-900/5"
    >
      <motion.div
        style={{
          scaleX,
          transformOrigin: '0% 50%',
          background: 'linear-gradient(90deg, #06D6F2 0%, #2563EB 35%, #7C3AED 65%, #EC268F 85%, #FB923C 100%)'
        }}
        className="h-full w-full"
      />
    </div>
  );
}
