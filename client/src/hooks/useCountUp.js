import { useState, useEffect, useRef } from 'react';

export default function useCountUp(target, duration = 2000, isRunning = false) {
  const [count, setCount] = useState(0);
  const frameRef = useRef(null);

  useEffect(() => {
    if (!isRunning) return;
    const startTime = performance.now();
    const easeOutQuad = (t) => t * (2 - t);

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      setCount(Math.round(easeOutQuad(progress) * target));
      if (progress < 1) frameRef.current = requestAnimationFrame(tick);
    };

    frameRef.current = requestAnimationFrame(tick);
    return () => { if (frameRef.current) cancelAnimationFrame(frameRef.current); };
  }, [target, duration, isRunning]);

  return count;
}
