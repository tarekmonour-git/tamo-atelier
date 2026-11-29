import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export const Preloader = ({ onComplete }) => {
  const [counter, setCounter] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCounter((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 200);
          return 100;
        }
        return prev + 2;
      });
    }, 25);
    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-[#0B0B0B] flex flex-col justify-between p-12 text-[#F5F2ED]"
      exit={{ y: '-100%', transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] } }}
    >
      <div className="flex justify-between items-center text-xs tracking-[0.3em] text-[#F5F2ED]/60 font-mono uppercase">
        <span>MAPUTO — MOZAMBIQUE</span>
        <span>COLLECTION 001</span>
      </div>

      <div className="flex flex-col items-center justify-center my-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
          className="text-[#F5F2ED] mb-10 w-full max-w-4xl px-8"
        >
          <img src="/assets/brand/tamo-wordmark.svg" alt="TAMO" className="w-full h-auto text-[#F5F2ED] filter drop-shadow-[0_10px_20px_rgba(245,242,237,0.15)]" />
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-8xl md:text-9xl font-display font-bold tracking-tighter text-[#F5F2ED]"
        >
          {String(counter).padStart(3, '0')}%
        </motion.div>
      </div>

      <div className="flex justify-between items-end text-xs tracking-widest text-[#F5F2ED]/40 font-mono">
        <span>INITIALIZING SYSTEM</span>
        <span>EST. 2026</span>
      </div>
    </motion.div>
  );
};
