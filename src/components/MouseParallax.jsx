import { useEffect, useState } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';

const MouseParallax = ({ children }) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      // Normalize mouse coordinates from -1 to 1
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = (e.clientY / window.innerHeight) * 2 - 1;
      setMousePosition({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Smooth mouse coordinates with spring physics
  const springConfig = { damping: 20, stiffness: 100, mass: 0.5 };
  const smoothX = useSpring(mousePosition.x * 100, springConfig);
  const smoothY = useSpring(mousePosition.y * 100, springConfig);

  // Background elements will move opposite to the mouse direction
  const xTransform1 = useTransform(smoothX, [-100, 100], [20, -20]);
  const yTransform1 = useTransform(smoothY, [-100, 100], [20, -20]);

  const xTransform2 = useTransform(smoothX, [-100, 100], [-30, 30]);
  const yTransform2 = useTransform(smoothY, [-100, 100], [-30, 30]);

  const xTransform3 = useTransform(smoothX, [-100, 100], [15, -15]);
  const yTransform3 = useTransform(smoothY, [-100, 100], [-15, 15]);

  return (
    <div className="relative w-full">
      {/* Background Floating Elements Layer */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <motion.div
          className="absolute top-[10%] left-[20%] w-[300px] h-[300px] rounded-full bg-white/5 blur-[120px]"
          style={{ x: xTransform1, y: yTransform1 }}
        />
        <motion.div
          className="absolute bottom-[20%] right-[10%] w-[400px] h-[400px] rounded-full bg-white/5 blur-[150px]"
          style={{ x: xTransform2, y: yTransform2 }}
        />
        <motion.div
          className="absolute top-[40%] left-[60%] w-[200px] h-[200px] rounded-full bg-white/10 blur-[100px]"
          style={{ x: xTransform3, y: yTransform3 }}
        />
      </div>

      {/* Content Layer */}
      <div className="relative z-10 w-full">
        {children}
      </div>
    </div>
  );
};

export default MouseParallax;
