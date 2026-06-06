import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const pageVariants = {
  initial: { opacity: 0, y: 10 },
  in: { opacity: 1, y: 0 },
  out: { opacity: 0, y: -10 }
};

const pageTransition = {
  type: 'tween',
  ease: 'easeInOut',
  duration: 0.4
};

const PageWrapper = ({ children }) => {
  const navigate = useNavigate();
  const startX = useRef(null);
  const startY = useRef(null);

  // --- Touch (mobile) ---
  const handleTouchStart = (e) => {
    startX.current = e.touches[0].clientX;
    startY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e) => {
    if (startX.current === null) return;
    const dx = e.changedTouches[0].clientX - startX.current;
    const dy = e.changedTouches[0].clientY - startY.current;
    if (Math.abs(dx) > Math.abs(dy) && dx > 60) {
      navigate(-1);
    }
    startX.current = null;
  };

  // --- Mouse (desktop) ---
  const handleMouseDown = (e) => {
    startX.current = e.clientX;
    startY.current = e.clientY;
  };

  const handleMouseUp = (e) => {
    if (startX.current === null) return;
    const dx = e.clientX - startX.current;
    const dy = e.clientY - startY.current;
    // Only fire if it was a mostly horizontal swipe, not a click
    if (Math.abs(dx) > Math.abs(dy) && dx > 80) {
      navigate(-1);
    }
    startX.current = null;
  };

  return (
    <motion.div
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={pageTransition}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      style={{ width: '100%', height: '100%', overflow: 'hidden', touchAction: 'pan-y' }}
    >
      {children}
    </motion.div>
  );
};

export default PageWrapper;
