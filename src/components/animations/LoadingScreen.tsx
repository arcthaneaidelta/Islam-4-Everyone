import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NoorLogo } from '../islamic/NoorLogo';

const MESSAGES = [
  'Preparing your space.',
  'Bringing everything together.',
  'Making room for reflection.',
];

interface LoadingScreenProps {
  onComplete: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [msgIndex, setMsgIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const start = Date.now();
    const duration = 2000;

    const timer = setInterval(() => {
      const elapsed = Date.now() - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (elapsed > 650 && elapsed < 1350) setMsgIndex(1);
      if (elapsed >= 1350) setMsgIndex(2);

      if (elapsed >= duration) {
        clearInterval(timer);
        setVisible(false);
        setTimeout(onComplete, 450);
      }
    }, 30);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#F7F5EF] bg-arch-pattern px-6"
          aria-live="polite"
        >
          {/* Subtle revealing geometric ring */}
          <motion.svg
            initial={{ opacity: 0, scale: 0.92, rotate: -8 }}
            animate={{ opacity: 0.25, scale: 1, rotate: 0 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            width="280"
            height="280"
            viewBox="0 0 280 280"
            fill="none"
            className="absolute pointer-events-none"
            aria-hidden="true"
          >
            <circle cx="140" cy="140" r="128" stroke="#A88B65" strokeWidth="0.75" />
            <rect
              x="50"
              y="50"
              width="180"
              height="180"
              stroke="#354438"
              strokeWidth="0.75"
            />
            <rect
              x="50"
              y="50"
              width="180"
              height="180"
              transform="rotate(45 140 140)"
              stroke="#A88B65"
              strokeWidth="0.75"
            />
          </motion.svg>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative z-10 flex flex-col items-center text-center"
          >
            <NoorLogo size="lg" showSubtext />
            <p className="mt-4 font-editorial italic text-lg text-[#354438]">
              A little closer to faith, every day.
            </p>

            {/* Thin progress bar */}
            <div className="mt-8 w-48 h-[2px] bg-[#E5E1D8] overflow-hidden rounded-full">
              <div
                className="h-full bg-[#354438] transition-all duration-100 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>

            <p className="mt-3 text-xs tracking-wide text-[#85877F] h-4">
              {MESSAGES[msgIndex]}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
