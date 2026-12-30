import { useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';

interface Hero3DImageProps {
  src: string;
  alt: string;
}

export default function Hero3DImage({ src, alt }: Hero3DImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), {
    stiffness: 160,
    damping: 20,
    mass: 0.6,
  });
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), {
    stiffness: 160,
    damping: 20,
    mass: 0.6,
  });
  const glareX = useSpring(useTransform(mouseX, [-0.5, 0.5], [15, 85]), {
    stiffness: 140,
    damping: 22,
  });
  const glareY = useSpring(useTransform(mouseY, [-0.5, 0.5], [15, 85]), {
    stiffness: 140,
    damping: 22,
  });
  const glareBg = useTransform(
    [glareX, glareY],
    ([x, y]) =>
      `radial-gradient(circle at ${x}% ${y}%, rgba(255, 255, 255, 0.24) 0%, rgba(255, 255, 255, 0.04) 38%, rgba(255, 255, 255, 0) 68%)`
  );

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative py-3 px-2 sm:p-4"
      style={{ perspective: 1300 }}
    >
      {/* Ambient idle 3D float + tilt layer */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 18 }}
        animate={{
          opacity: 1,
          scale: 1,
          y: hovered ? -4 : [0, -7, 0],
          rotateY: hovered ? 0 : [-2.4, 2.4, -2.4],
          rotateX: hovered ? 0 : [1.4, -1.4, 1.4],
        }}
        transition={{
          opacity: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
          scale: { duration: 0.85, ease: [0.16, 1, 0.3, 1] },
          y: hovered ? { duration: 0.3 } : { duration: 9, repeat: Infinity, ease: 'easeInOut' },
          rotateY: hovered ? { duration: 0.3 } : { duration: 10, repeat: Infinity, ease: 'easeInOut' },
          rotateX: hovered ? { duration: 0.3 } : { duration: 12, repeat: Infinity, ease: 'easeInOut' },
        }}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative"
      >
        {/* Interactive cursor 3D tilt wrapper */}
        <motion.div
          style={{
            rotateX,
            rotateY,
            transformStyle: 'preserve-3d',
          }}
          className="relative"
        >
          {/* Back architectural depth plate */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-beige/70 border border-champagne/55 translate-x-4 translate-y-4 sm:translate-x-5 sm:translate-y-5 shadow-[0_28px_55px_-20px_rgba(23,23,23,0.18)]"
            style={{ transform: 'translateZ(-28px)' }}
          />

          {/* Main floating hero photograph frame */}
          <div
            className="relative overflow-hidden bg-beige/40 aspect-[16/10] lg:aspect-[16/11] border border-white/60 shadow-[0_32px_70px_-18px_rgba(23,23,23,0.28)]"
            style={{ transform: 'translateZ(20px)' }}
          >
            <motion.img
              src={src}
              alt={alt}
              className="w-full h-full object-cover will-change-transform"
              referrerPolicy="no-referrer"
              initial={{ scale: 1.08 }}
              animate={{
                scale: [1.03, 1.085, 1.03],
                x: [0, -8, 0],
              }}
              transition={{
                duration: 18,
                repeat: Infinity,
                repeatType: 'mirror',
                ease: 'easeInOut',
              }}
            />

            {/* Subtle champagne light sheen following cursor tilt */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-opacity duration-300"
              style={{
                background: glareBg,
                opacity: hovered ? 1 : 0.25,
              }}
            />
          </div>

          {/* Subtle champagne floating corner accent line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-2.5 -left-2.5 w-16 h-16 border-t border-l border-champagne"
            style={{ transform: 'translateZ(42px)' }}
          />
        </motion.div>
      </motion.div>
    </div>
  );
}
