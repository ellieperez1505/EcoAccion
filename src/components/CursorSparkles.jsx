import React, { useEffect, useRef, useState } from 'react';

const MAX_SPARKLES = 26;
const SPARKLE_LIFETIME_MS = 820;

export default function CursorSparkles() {
  const [sparkles, setSparkles] = useState([]);
  const lastSpawnRef = useRef(0);
  const lastPosRef = useRef({ x: -999, y: -999 });
  const idRef = useRef(0);
  const timersRef = useRef(new Set());

  useEffect(() => {
    const timers = timersRef.current;

    const spawnSparkle = (x, y) => {
      const now = performance.now();
      const dxMove = x - lastPosRef.current.x;
      const dyMove = y - lastPosRef.current.y;
      const distSq = dxMove * dxMove + dyMove * dyMove;

      if (now - lastSpawnRef.current < 32 && distSq < 196) {
        return;
      }

      lastSpawnRef.current = now;
      lastPosRef.current = { x, y };

      const id = ++idRef.current;
      const isAltColor = id % 2 === 0;
      const sparkle = {
        id,
        x,
        y,
        size: 10 + (id % 4) * 3,
        dx: `${Math.round((Math.random() - 0.5) * 34)}px`,
        dy: `${Math.round(-12 - Math.random() * 22)}px`,
        rot: `${Math.round((Math.random() - 0.5) * 90)}deg`,
        color: isAltColor ? '#E5D7C4' : '#CFBB99',
        isStar: id % 3 !== 0
      };

      setSparkles((prev) => [...prev.slice(-(MAX_SPARKLES - 1)), sparkle]);

      const timer = window.setTimeout(() => {
        setSparkles((prev) => prev.filter((item) => item.id !== id));
        timers.delete(timer);
      }, SPARKLE_LIFETIME_MS);

      timers.add(timer);
    };

    const handleMouseMove = (e) => {
      spawnSparkle(e.clientX, e.clientY);
    };

    const handleTouchMove = (e) => {
      if (e.touches && e.touches[0]) {
        spawnSparkle(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      timers.forEach((t) => window.clearTimeout(t));
      timers.clear();
    };
  }, []);

  return (
    <div className="cursor-sparkles-layer" aria-hidden="true">
      {sparkles.map((s) => (
        <span
          key={s.id}
          className={`cursor-sparkle ${s.isStar ? 'sparkle-star' : 'sparkle-dot'}`}
          style={{
            left: `${s.x}px`,
            top: `${s.y}px`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            backgroundColor: s.color,
            '--sparkle-dx': s.dx,
            '--sparkle-dy': s.dy,
            '--sparkle-rot': s.rot
          }}
        />
      ))}
    </div>
  );
}
