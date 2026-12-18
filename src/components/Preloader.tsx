import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import "./Preloader.css";

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const start = performance.now();
    const duration = 1250;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
        }, 180);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {visible && (
        <motion.div
          className="preloader-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Loading portfolio"
        >
          <div className="preloader-glow" aria-hidden="true" />

          <motion.div
            className="preloader-card"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="preloader-brand-row">
              <span className="preloader-brand">SARTHAK</span>
              <span className="preloader-sub">crafting clean web experiences</span>
            </div>

            <div className="preloader-bar-wrap">
              <div
                className="preloader-bar-fill"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="preloader-meta">
              <span>Loading portfolio</span>
              <span className="preloader-percent">{String(progress).padStart(2, "0")}%</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
