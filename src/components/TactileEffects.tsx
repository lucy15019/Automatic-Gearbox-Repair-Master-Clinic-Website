import React, { useEffect, useState } from 'react';

interface RippleItem {
  id: number;
  x: number;
  y: number;
  tone: 'gold' | 'red' | 'emerald';
}

/**
 * Global React tactile press feedback layer:
 * Spawns a crisp mechanical ring-pulse at the exact click/tap point
 * whenever a user presses any button, link, tab, or interactive card.
 */
export const TactilePressLayer: React.FC = () => {
  const [ripples, setRipples] = useState<RippleItem[]>([]);

  useEffect(() => {
    let nextId = 1;

    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const interactive = target.closest('button, a[href], [role="button"], [role="tab"], label');
      if (!interactive) return;

      const classes = interactive.className?.toString() ?? '';
      let tone: RippleItem['tone'] = 'gold';
      if (classes.includes('emerald')) {
        tone = 'emerald';
      } else if (classes.includes('crimson')) {
        tone = 'red';
      }

      const id = nextId++;
      setRipples((prev) => [...prev.slice(-6), { id, x: e.clientX, y: e.clientY, tone }]);

      window.setTimeout(() => {
        setRipples((prev) => prev.filter((item) => item.id !== id));
      }, 480);
    };

    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    return () => window.removeEventListener('pointerdown', handlePointerDown);
  }, []);

  if (ripples.length === 0) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[70] overflow-hidden" aria-hidden="true">
      {ripples.map((ripple) => {
        const ringColor =
          ripple.tone === 'emerald'
            ? 'border-emerald-400/80 bg-emerald-400/15'
            : ripple.tone === 'red'
              ? 'border-crimson-bright/80 bg-crimson/15'
              : 'border-gold/80 bg-gold/15';

        return (
          <span
            key={ripple.id}
            style={{ left: ripple.x, top: ripple.y }}
            className={`fixed w-9 h-9 rounded-full border-2 animate-tactile-ripple ${ringColor}`}
          />
        );
      })}
    </div>
  );
};
