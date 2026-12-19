import React, { useRef, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';

export interface TiltCard3DProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  scaleOnHover?: number;
}

export const TiltCard3D: React.FC<TiltCard3DProps> = ({
  children,
  className = '',
  maxTilt = 8,
  scaleOnHover = 1.02,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = Boolean(useReducedMotion());
  const [isHovered, setIsHovered] = useState(false);

  const springConfig = { stiffness: 260, damping: 22, mass: 0.5 };

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const smoothRotateX = useSpring(rotateX, springConfig);
  const smoothRotateY = useSpring(rotateY, springConfig);

  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const smoothGlareX = useSpring(glareX, springConfig);
  const smoothGlareY = useSpring(glareY, springConfig);

  const glareBackground = useMotionTemplate`radial-gradient(420px circle at ${smoothGlareX}% ${smoothGlareY}%, rgba(255, 255, 255, 0.16), transparent 62%)`;

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    const y = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));

    rotateY.set((x - 0.5) * (maxTilt * 2));
    rotateX.set((0.5 - y) * (maxTilt * 2));
    glareX.set(x * 100);
    glareY.set(y * 100);
  };

  const handleMouseEnter = () => {
    if (!shouldReduceMotion) {
      setIsHovered(true);
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    rotateX.set(0);
    rotateY.set(0);
    glareX.set(50);
    glareY.set(50);
  };

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: '1000px' }}
      className={`relative ${className}`}
    >
      <motion.div
        style={{
          rotateX: smoothRotateX,
          rotateY: smoothRotateY,
          transformStyle: 'preserve-3d',
          scale: isHovered ? scaleOnHover : 1,
        }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="relative h-full w-full will-change-transform"
      >
        {children}

        {/* Specular Light Sheen Overlay */}
        <motion.div
          aria-hidden="true"
          style={{
            background: glareBackground,
            opacity: isHovered ? 1 : 0,
            transform: 'translateZ(20px)',
          }}
          transition={{ duration: 0.2 }}
          className="pointer-events-none absolute inset-0 z-20 rounded-[inherit]"
        />
      </motion.div>
    </div>
  );
};

export default TiltCard3D;
