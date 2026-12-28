import { useEffect, useState } from 'react';
import { AccessibilityInfo } from 'react-native';

/** Runs from 0 to 1 each time `key` changes. Jumps straight to 1 for people who prefer less motion. */
export function useSlide(key: string | number, ms = 750) {
  const [p, setP] = useState(0);
  useEffect(() => {
    let frame = 0, live = true;
    setP(0);
    AccessibilityInfo.isReduceMotionEnabled().catch(() => false).then((still) => {
      if (!live) return;
      if (still) return setP(1);
      const start = Date.now() + 180;
      const tick = () => {
        const t = Math.min(1, Math.max(0, (Date.now() - start) / ms));
        setP(1 - Math.pow(1 - t, 4));
        if (t < 1 && live) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    return () => { live = false; cancelAnimationFrame(frame); };
  }, [key, ms]);
  return p;
}
