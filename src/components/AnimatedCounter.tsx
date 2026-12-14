import { useEffect, useRef, useState } from 'react';
import { animate, useInView } from 'motion/react';

interface AnimatedCounterProps {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
  formatLocale?: boolean;
}

export function AnimatedCounter({
  value,
  decimals = 0,
  prefix = '',
  suffix = '',
  duration = 0.75,
  className = '',
  formatLocale = true,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const prevValue = useRef(0);
  const [display, setDisplay] = useState(() =>
    decimals > 0 ? value.toFixed(decimals) : formatLocale ? Math.round(value).toLocaleString('en-US') : String(Math.round(value))
  );

  useEffect(() => {
    if (!inView) return;
    const from = prevValue.current;
    prevValue.current = value;

    const controls = animate(from, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        if (decimals > 0) {
          setDisplay(latest.toFixed(decimals));
        } else {
          const rounded = Math.round(latest);
          setDisplay(formatLocale ? rounded.toLocaleString('en-US') : String(rounded));
        }
      },
    });

    return () => controls.stop();
  }, [value, decimals, duration, inView, formatLocale]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}
